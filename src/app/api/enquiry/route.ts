import { createHash } from "node:crypto";
import { enquiryLoanOptions } from "@/content/site";
import { enquiryDryRun, missingEnquiryConfig, serverEnv } from "@/lib/env.server";
import { allowEnquiry } from "@/lib/ratelimit";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";
import { enquiryRequestSchema } from "@/lib/validators";

/** Bigger bodies are refused before parsing (the largest real form is ~2 KB). */
const MAX_BODY_BYTES = 16 * 1024;

/** Form values that are real `loan_type` enum values (slug with "-" → "_"). */
const LOAN_TYPE_VALUES = new Set([
  ...enquiryLoanOptions().map((o) => o.value),
  "other",
]);

type ErrorCode = "invalid" | "verify" | "rate_limited" | "unavailable" | "forbidden";

function fail(code: ErrorCode, status: number) {
  return Response.json({ ok: false, error: code }, { status, headers: { "Cache-Control": "no-store" } });
}

function clientIp(request: Request): string | null {
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || null;
}

function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false; // e.g. "null" from a sandboxed frame
  }
}

function toLoanType(value: string | undefined): string | null {
  if (!value || !LOAN_TYPE_VALUES.has(value)) return null;
  return value.replace(/-/g, "_");
}

/**
 * POST /api/enquiry: the website's enquiry forms (free consultation "Call me
 * now" and "Book an appointment", and the loan-page enquiry form).
 *
 * Order (TECH.md §5): same-origin check → size limit → Zod validation →
 * Turnstile → rate limit (3 per 10 min per IP) → insert with the service-role
 * client. Nothing here is cached, and nothing the database returns is sent back.
 */
export async function POST(request: Request): Promise<Response> {
  // Same-origin only: browsers always send Origin on a cross-site POST.
  if (!sameOrigin(request)) return fail("forbidden", 403);

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return fail("invalid", 413);

  let json: unknown;
  try {
    json = JSON.parse(raw);
  } catch {
    return fail("invalid", 400);
  }

  const parsed = enquiryRequestSchema.safeParse(json);
  if (!parsed.success) return fail("invalid", 400);
  const { form, turnstileToken, pagePath, website } = parsed.data;

  // Honeypot: pretend it worked so the bot learns nothing.
  if (website) return Response.json({ ok: true });

  if (enquiryDryRun()) {
    console.info("[enquiry] dry run, not saved:", form.type);
    return Response.json({ ok: true, dryRun: true });
  }

  const missing = missingEnquiryConfig();
  if (missing.length > 0) {
    console.error("[enquiry] not configured, missing:", missing.join(", "));
    return fail("unavailable", 503);
  }

  const ip = clientIp(request);
  if (!(await verifyTurnstile(turnstileToken, ip))) return fail("verify", 400);

  const ipHash = createHash("sha256")
    .update(`${ip ?? "unknown"}:${serverEnv.IP_HASH_SALT}`)
    .digest("hex");
  if (!(await allowEnquiry(ipHash))) return fail("rate_limited", 429);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fail("unavailable", 503);

  const common = {
    full_name: form.name,
    phone: `+91${form.mobile}`,
    message: form.message ?? null,
    page_path: pagePath ?? null,
    consent_at: new Date().toISOString(),
    ip_hash: ipHash,
  };

  const row =
    form.type === "application"
      ? {
          ...common,
          enquiry_type: form.loanType === "general" ? "general" : "application",
          loan_type: toLoanType(form.loanType),
          city: form.city,
          approx_amount: form.amount ?? null,
          preferred_time: form.callTime ?? null,
        }
      : form.type === "appointment"
        ? {
            ...common,
            enquiry_type: "appointment",
            loan_type: toLoanType(form.loanType),
            preferred_date: form.date,
            preferred_slot: form.slot,
            meeting_type: form.meeting,
          }
        : {
            ...common,
            enquiry_type: "callback",
            loan_type: toLoanType(form.loanType),
          };

  const { error } = await supabase.from("enquiries").insert(row);
  if (error) {
    // Log the code only: the message can echo the customer's details.
    console.error("[enquiry] insert failed:", error.code);
    return fail("unavailable", 503);
  }

  return Response.json({ ok: true }, { status: 201, headers: { "Cache-Control": "no-store" } });
}

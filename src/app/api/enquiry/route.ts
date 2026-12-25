import { balanceTransferCard, enquiryLoanOptions } from "@/content/site";
import { clientIp, fail, hashIp, readJsonBody } from "@/lib/api-guard";
import { enquiryDryRun, missingEnquiryConfig } from "@/lib/env.server";
import { allowEnquiry } from "@/lib/ratelimit";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";
import { enquiryRequestSchema } from "@/lib/validators";

/** Form values that are real `loan_type` enum values (slug with "-" → "_"). */
const LOAN_TYPE_VALUES = new Set([
  ...enquiryLoanOptions().map((o) => o.value),
  "other",
]);

function toLoanType(value: string | undefined): string | null {
  if (!value || !LOAN_TYPE_VALUES.has(value)) return null;
  // "Balance Transfer / Takeover" is the takeover service (the enum's own
  // balance_transfer value is retired, docs/DATABASE.md §2).
  if (value === balanceTransferCard.id) return "home_loan_takeover";
  return value.replace(/-/g, "_");
}

/**
 * POST /api/enquiry: the website's enquiry forms (free consultation "Call me
 * now" and "Book an appointment", and the loan-page enquiry form).
 *
 * Order (TECH.md §5): same-origin check → size limit → Zod validation → honeypot →
 * Turnstile → rate limit (3 per 10 min per IP) → insert with the service-role
 * client. Nothing here is cached, and nothing the database returns is sent back.
 */
export async function POST(request: Request): Promise<Response> {
  const body = await readJsonBody(request);
  if (!body.ok) return body.response;

  const parsed = enquiryRequestSchema.safeParse(body.json);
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

  const ipHash = hashIp(ip);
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

import { after } from "next/server";
import { clientIp, fail, hashIp, readJsonBody } from "@/lib/api-guard";
import { enquiryDryRun, missingEnquiryConfig } from "@/lib/env.server";
import { sendGrievanceAlert } from "@/lib/grievance-alert";
import { maskSensitiveNumbers } from "@/lib/mask";
import { allowGrievance } from "@/lib/ratelimit";
import { getSupabaseAdmin } from "@/lib/supabase/admin";
import { verifyTurnstile } from "@/lib/turnstile";
import { grievanceRequestSchema, todayInIndia } from "@/lib/validators";

/**
 * POST /api/grievance: the complaint form on /grievance.
 *
 * Same order as /api/enquiry (TECH.md §5): same-origin check → size limit → Zod
 * validation → Turnstile → rate limit (3 per hour per IP) → mask Aadhaar, PAN and
 * card numbers → insert with the service-role client. The answer has only the
 * reference number. The officer's alert email goes out after the response.
 */
export async function POST(request: Request): Promise<Response> {
  const body = await readJsonBody(request);
  if (!body.ok) return body.response;

  const parsed = grievanceRequestSchema.safeParse(body.json);
  if (!parsed.success) return fail("invalid", 400);
  const { form, turnstileToken, website } = parsed.data;

  // Honeypot. Unlike the enquiry form this doesn't pretend it worked: if a browser
  // autofilled the field, the customer must not think their complaint was received.
  if (website) return fail("invalid", 400);

  if (enquiryDryRun()) {
    console.info("[grievance] dry run, not saved");
    const referenceNo = `NM-G-${todayInIndia().slice(0, 4)}-0000`;
    return Response.json({ ok: true, referenceNo, dryRun: true });
  }

  const missing = missingEnquiryConfig();
  if (missing.length > 0) {
    console.error("[grievance] not configured, missing:", missing.join(", "));
    return fail("unavailable", 503);
  }

  const ip = clientIp(request);
  if (!(await verifyTurnstile(turnstileToken, ip))) return fail("verify", 400);
  if (!(await allowGrievance(hashIp(ip)))) return fail("rate_limited", 429);

  const supabase = getSupabaseAdmin();
  if (!supabase) return fail("unavailable", 503);

  const { data, error } = await supabase
    .from("grievances")
    .insert({
      name: form.name,
      mobile: `+91${form.mobile}`,
      email: form.email ?? null,
      type: form.type,
      reference: form.reference ?? null,
      message: maskSensitiveNumbers(form.message),
      consent_at: new Date().toISOString(),
    })
    .select("reference_no")
    .single<{ reference_no: string }>();
  if (error) {
    // Log the code only: the message can echo the customer's details.
    console.error("[grievance] insert failed:", error.code);
    return fail("unavailable", 503);
  }

  const referenceNo = data.reference_no;
  after(() => sendGrievanceAlert(referenceNo, form.type));

  return Response.json(
    { ok: true, referenceNo },
    { status: 201, headers: { "Cache-Control": "no-store" } },
  );
}

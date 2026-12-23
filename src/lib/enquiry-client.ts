import { consultationForm } from "@/content/site";
import type { EnquiryRequest } from "@/lib/validators";

export type SendResult = { ok: true } | { ok: false; message: string };

/** Sends a form to POST /api/enquiry and turns any failure into a message to show. */
export async function sendEnquiry(
  form: EnquiryRequest["form"],
  turnstileToken: string | null,
  website = "",
): Promise<SendResult> {
  const { errors } = consultationForm;
  const body: EnquiryRequest = {
    form,
    turnstileToken: turnstileToken ?? "",
    pagePath: window.location.pathname,
    ...(website ? { website } : {}),
  };
  try {
    const res = await fetch("/api/enquiry", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => null)) as { error?: string } | null;
    if (data?.error === "verify") return { ok: false, message: errors.verify };
    if (data?.error === "rate_limited") return { ok: false, message: errors.rateLimited };
    return { ok: false, message: errors.failed };
  } catch {
    return { ok: false, message: errors.failed };
  }
}

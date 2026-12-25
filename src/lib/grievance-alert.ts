import "server-only";
import { grievanceTypes, isPlaceholder } from "@/content/site";
import { serverEnv } from "@/lib/env.server";
import { getSiteSettings } from "@/lib/settings";
import type { Grievance } from "@/lib/validators";

const RESEND_URL = "https://api.resend.com/emails";

/**
 * Emails the grievance officer that a new complaint has been saved (Resend).
 *
 * The email has the reference number and type only: the customer's name, number
 * and message stay in the database. It never throws, because the complaint is
 * already saved. It is skipped, with a warning in the server log, until
 * RESEND_API_KEY, ALERT_FROM_EMAIL and the officer's real email are all set.
 */
export async function sendGrievanceAlert(referenceNo: string, type: Grievance["type"]): Promise<void> {
  const { email } = (await getSiteSettings()).grievanceOfficer;
  const key = serverEnv.RESEND_API_KEY;
  const from = serverEnv.ALERT_FROM_EMAIL;
  if (!key || !from || isPlaceholder(email)) {
    console.warn(
      `[grievance] ${referenceNo} saved, but no alert email: set RESEND_API_KEY, ALERT_FROM_EMAIL and the grievance officer's email`,
    );
    return;
  }

  const label = grievanceTypes.find((t) => t.value === type)?.label ?? type;
  try {
    const res = await fetch(RESEND_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        "Idempotency-Key": `grievance/${referenceNo}`,
      },
      body: JSON.stringify({
        from,
        to: [email],
        subject: `New complaint ${referenceNo} (${label})`,
        text: [
          "A new complaint was sent through the website.",
          "",
          `Reference number: ${referenceNo}`,
          `Type: ${label}`,
          "",
          "The customer's details and message are in the grievances table. They are left out of this email to protect their privacy.",
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });
    if (!res.ok) console.error(`[grievance] ${referenceNo}: alert email failed:`, res.status);
  } catch {
    console.error(`[grievance] ${referenceNo}: alert email failed: no answer from Resend`);
  }
}

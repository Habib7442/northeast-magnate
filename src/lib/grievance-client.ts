import { grievanceForm } from "@/content/site";
import type { GrievanceRequest } from "@/lib/validators";

export type GrievanceResult = { ok: true; referenceNo: string } | { ok: false; message: string };

/** Sends the complaint to POST /api/grievance and turns any failure into a message to show. */
export async function sendGrievance(body: GrievanceRequest): Promise<GrievanceResult> {
  const { errors } = grievanceForm;
  try {
    const res = await fetch("/api/grievance", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = (await res.json().catch(() => null)) as { error?: string; referenceNo?: string } | null;
    if (res.ok && data?.referenceNo) return { ok: true, referenceNo: data.referenceNo };
    if (data?.error === "verify") return { ok: false, message: errors.verify };
    if (data?.error === "rate_limited") return { ok: false, message: errors.rateLimited };
    return { ok: false, message: errors.failed };
  } catch {
    return { ok: false, message: errors.failed };
  }
}

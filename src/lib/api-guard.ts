import "server-only";
import { createHash } from "node:crypto";
import { serverEnv } from "@/lib/env.server";

/** Checks shared by the public form routes (/api/enquiry and /api/grievance). */

/** Bigger bodies are refused before parsing (the largest real form is well under this). */
const MAX_BODY_BYTES = 16 * 1024;

export type ApiErrorCode = "invalid" | "verify" | "rate_limited" | "unavailable" | "forbidden";

export function fail(code: ApiErrorCode, status: number): Response {
  return Response.json({ ok: false, error: code }, { status, headers: { "Cache-Control": "no-store" } });
}

export function clientIp(request: Request): string | null {
  const real = request.headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || null;
}

/** Salted, so the stored or rate-limited value can't be turned back into an IP. */
export function hashIp(ip: string | null): string {
  return createHash("sha256")
    .update(`${ip ?? "unknown"}:${serverEnv.IP_HASH_SALT}`)
    .digest("hex");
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

/**
 * The parsed JSON body of a same-origin request, or the error to answer with.
 * Browsers always send Origin on a cross-site POST.
 */
export async function readJsonBody(
  request: Request,
): Promise<{ ok: true; json: unknown } | { ok: false; response: Response }> {
  if (!sameOrigin(request)) return { ok: false, response: fail("forbidden", 403) };
  const raw = await request.text();
  // Bytes, not characters: an Assamese or Hindi letter is 3 bytes.
  if (Buffer.byteLength(raw) > MAX_BODY_BYTES) return { ok: false, response: fail("invalid", 413) };
  try {
    return { ok: true, json: JSON.parse(raw) };
  } catch {
    return { ok: false, response: fail("invalid", 400) };
  }
}

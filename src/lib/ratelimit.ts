import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { serverEnv } from "@/lib/env.server";

type Window = Parameters<typeof Ratelimit.slidingWindow>[1];

/** A limiter per form, created on first use. Null until Upstash is configured. */
function lazyLimiter(requests: number, window: Window, prefix: string): () => Ratelimit | null {
  let limiter: Ratelimit | null = null;
  return () => {
    const url = serverEnv.UPSTASH_REDIS_REST_URL;
    const token = serverEnv.UPSTASH_REDIS_REST_TOKEN;
    if (!url || !token) return null;
    limiter ??= new Ratelimit({
      redis: new Redis({ url, token }),
      limiter: Ratelimit.slidingWindow(requests, window),
      prefix,
    });
    return limiter;
  };
}

/** Enquiries: 3 per 10 minutes per IP (TECH.md §5). */
const enquiryLimiter = lazyLimiter(3, "10 m", "nm:rl:enquiry");
/** Complaints: 3 per hour per IP. */
const grievanceLimiter = lazyLimiter(3, "1 h", "nm:rl:grievance");

/** Fails closed: if the limiter is missing or Redis errors, the request is refused. */
async function allow(limiter: Ratelimit | null, ipHash: string): Promise<boolean> {
  if (!limiter) return false;
  try {
    const { success } = await limiter.limit(ipHash);
    return success;
  } catch {
    return false;
  }
}

/** True if this IP (hashed) may send another enquiry. */
export const allowEnquiry = (ipHash: string) => allow(enquiryLimiter(), ipHash);

/** True if this IP (hashed) may send another complaint. */
export const allowGrievance = (ipHash: string) => allow(grievanceLimiter(), ipHash);

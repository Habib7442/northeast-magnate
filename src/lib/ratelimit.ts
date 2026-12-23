import "server-only";
import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";
import { serverEnv } from "@/lib/env.server";

let enquiryLimiter: Ratelimit | null = null;

/** Enquiries: 3 per 10 minutes per IP (TECH.md §5). Null until Upstash is configured. */
function getEnquiryLimiter(): Ratelimit | null {
  const url = serverEnv.UPSTASH_REDIS_REST_URL;
  const token = serverEnv.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;
  enquiryLimiter ??= new Ratelimit({
    redis: new Redis({ url, token }),
    limiter: Ratelimit.slidingWindow(3, "10 m"),
    prefix: "nm:rl:enquiry",
  });
  return enquiryLimiter;
}

/**
 * True if this IP (hashed) may send another enquiry. Fails closed: if the
 * limiter is missing or Redis errors, the request is refused.
 */
export async function allowEnquiry(ipHash: string): Promise<boolean> {
  const limiter = getEnquiryLimiter();
  if (!limiter) return false;
  try {
    const { success } = await limiter.limit(ipHash);
    return success;
  } catch {
    return false;
  }
}

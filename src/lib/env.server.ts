import "server-only";
import { z } from "zod";

/**
 * Server-only secrets (TECH.md §3). Never import this file from a client
 * component: `server-only` makes that a build error.
 *
 * Every value is optional here so the site still builds and pages still render
 * before the services are set up. The routes that need them check with
 * `missingEnquiryConfig()` and refuse to run in production without them.
 */
const serverSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.url().optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
  UPSTASH_REDIS_REST_URL: z.url().optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),
  /** Mixed into the IP before hashing, so enquiries.ip_hash can't be reversed. */
  IP_HASH_SALT: z.string().min(16).optional(),
  /**
   * "1" lets the enquiry API accept requests without saving them (for local
   * testing with `pnpm start`). Ignored on Vercel production.
   */
  ENQUIRY_DRY_RUN: z.enum(["0", "1"]).optional(),
  /** Emails the grievance officer about new complaints. Without them no email is sent. */
  RESEND_API_KEY: z.string().min(1).optional(),
  /** The sender, on a domain verified in Resend: "Northeast Magnate <alerts@…>". */
  ALERT_FROM_EMAIL: z.string().min(3).optional(),
});

const read = (key: string) => process.env[key] || undefined;

export const serverEnv = serverSchema.parse({
  NEXT_PUBLIC_SUPABASE_URL: read("NEXT_PUBLIC_SUPABASE_URL"),
  SUPABASE_SERVICE_ROLE_KEY: read("SUPABASE_SERVICE_ROLE_KEY"),
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: read("NEXT_PUBLIC_TURNSTILE_SITE_KEY"),
  TURNSTILE_SECRET_KEY: read("TURNSTILE_SECRET_KEY"),
  UPSTASH_REDIS_REST_URL: read("UPSTASH_REDIS_REST_URL"),
  UPSTASH_REDIS_REST_TOKEN: read("UPSTASH_REDIS_REST_TOKEN"),
  IP_HASH_SALT: read("IP_HASH_SALT"),
  ENQUIRY_DRY_RUN: read("ENQUIRY_DRY_RUN"),
  RESEND_API_KEY: read("RESEND_API_KEY"),
  ALERT_FROM_EMAIL: read("ALERT_FROM_EMAIL"),
});

/** The env var names the enquiry and grievance APIs need and don't have. */
export function missingEnquiryConfig(): string[] {
  const required = [
    "NEXT_PUBLIC_SUPABASE_URL",
    "SUPABASE_SERVICE_ROLE_KEY",
    "NEXT_PUBLIC_TURNSTILE_SITE_KEY",
    "TURNSTILE_SECRET_KEY",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "IP_HASH_SALT",
  ] as const;
  return required.filter((key) => !serverEnv[key]);
}

/**
 * Accept enquiries and complaints without saving them: in `next dev`, or with
 * ENQUIRY_DRY_RUN=1 anywhere except Vercel production.
 */
export function enquiryDryRun(): boolean {
  if (process.env.VERCEL_ENV === "production") return false;
  return process.env.NODE_ENV === "development" || serverEnv.ENQUIRY_DRY_RUN === "1";
}

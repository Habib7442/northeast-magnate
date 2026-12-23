import { z } from "zod";

/**
 * Public env vars validated at boot (TECH.md §3). Server-only secrets get
 * their own schema in later phases, inside files marked `import "server-only"`.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  /**
   * Base URL of the separate staff (admin) panel, e.g. https://admin.northeastmagnate.com.
   * Optional: until it's set, /login's staff buttons go to /login/staff ("coming soon").
   */
  NEXT_PUBLIC_ADMIN_URL: z.url().optional(),
  /** Cloudflare Turnstile site key (public). Without it the forms show no widget. */
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1).optional(),
});

export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
  NEXT_PUBLIC_ADMIN_URL: process.env.NEXT_PUBLIC_ADMIN_URL || undefined,
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || undefined,
});

/** Where a staff sign-in button goes: the staff panel, or the "coming soon" page. */
export function staffSignInUrl(role: "employee" | "admin"): string {
  const base = publicEnv.NEXT_PUBLIC_ADMIN_URL?.replace(/\/$/, "");
  return base ? `${base}/sign-in?role=${role}` : "/login/staff";
}

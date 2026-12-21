import { z } from "zod";

/**
 * Public env vars validated at boot (TECH.md §3). Server-only secrets get
 * their own schema in later phases, inside files marked `import "server-only"`.
 */
const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

export const publicEnv = publicSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || undefined,
});

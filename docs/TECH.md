# TECH.md — Stack, Structure, Security

## 1. Stack

| Concern | Choice |
|---|---|
| Framework | Next.js (latest stable, App Router, React Server Components), TypeScript strict |
| Styling | Tailwind CSS v4 (tokens from DESIGN.md as CSS variables + `@theme`) |
| UI primitives | shadcn/ui (restyled), Radix |
| Animation | **Motion** (`motion`, motion.dev) only: `LazyMotion` + `domAnimation` + `m` components (`motion/react-m`), shared `Reveal` / `RevealStagger` components, `useReducedMotion`. Native scrolling. Motion is the only animation library (see MOTION.md) |
| State | Zustand (UI state: mobile menu, EMI inputs); TanStack Query (tracking page data) |
| Forms | React Hook Form + Zod (shared schemas client + server) |
| Auth | Customers: custom secure tracking links (DB-backed sessions) + optional Google sign-in via Clerk. Staff: Clerk email + password (admin project). **No SMS OTP.** |
| Database / storage | Supabase (Postgres + RLS + private Storage), using Clerk's native Supabase integration (third-party auth) |
| Bot protection | Cloudflare Turnstile |
| Rate limiting | Upstash Redis (`@upstash/ratelimit`) |
| Email alerts | Resend (new-enquiry alert to the client, optional) |
| Errors | Sentry |
| Analytics | GA4 + Search Console |
| Hosting | Vercel (app), Cloudflare (DNS, WAF, R2 for backups) |
| Package manager | pnpm |
| Testing | Vitest (unit: EMI maths, validators), Playwright (smoke: home loads, form submits, tracking link → DOB check → view, locked link, expired link) |

## 2. Folder structure

```
src/
  app/
    (site)/                     public pages (header, footer)
      page.tsx                  home
      loans/page.tsx
      loans/[slug]/page.tsx     generateStaticParams from site.ts
      emi-calculator/page.tsx
      about/ contact/ privacy-policy/ terms/ refund-policy/ grievance/
      [city]/page.tsx           city landing pages (static params)
      template.tsx              page transition
      layout.tsx
    track/                      "Track my loan" (calm UI, noindex)
      page.tsx                  landing: link explanation + Continue with Google
      [token]/page.tsx          identity check (DOB / PAN last 4)
      view/page.tsx             application list (Google) / application view
      view/[applicationId]/page.tsx
      google/page.tsx           post-Google-sign-in matcher
      layout.tsx
    api/
      enquiry/route.ts          POST: Turnstile + rate limit + insert
      grievance/route.ts        POST: complaint form; same checks, masks ID/card numbers, emails the officer
      track/verify/route.ts     POST: token + DOB/PAN check → session cookie
      track/logout/route.ts     POST: end session
      documents/upload-url/route.ts   POST: signed upload URL
      documents/confirm/route.ts      POST: record upload
      documents/view-url/route.ts     POST: signed view URL (60s)
    sitemap.ts  robots.ts  opengraph-image.tsx
    layout.tsx  globals.css
  components/
    ui/                         shadcn components
    motion/                     MotionProvider (LazyMotion), Reveal + RevealStagger (once-only scroll reveals)
    sections/home/              Hero, Manifesto, LoanGallery, Climb, EmiInstrument, WhyBento, Partners, Proof, Coverage, Faq, FinalCta
    sections/shared/            EnquiryForm, LoanHero, DocumentTabs, CityContent
    brand/                      RhinoLineArt, Logo, LiveClock
    track/                      StatusTimeline, DocumentRow, UploadDropzone, AdvisorCard, IdentityCheck
  content/
    site.ts                     ALL copy, loan types, cities, FAQs, flags
  lib/
    emi.ts  emi.test.ts
    format.ts                   INR formatting, lakh/crore words
    motion.ts                   EASE_ASCENT + shared Motion variants
    validators.ts               Zod schemas
    supabase/server.ts          server client (Clerk token)
    supabase/admin.ts           service-role client — import 'server-only'
    supabase/browser.ts
    ratelimit.ts
    turnstile.ts
    auth.ts                     role helpers
    tracking.ts                 token hashing, session create/read/revoke, getTrackedAccess()
  hooks/
  stores/
  middleware.ts
public/
  brand/ (rhino.svg, logo.svg, wordmark.svg)
  images/ (avif/webp)
  textures/ (grain, mist layers)
```

## 3. Environment variables

```
NEXT_PUBLIC_SITE_URL=
NEXT_PUBLIC_ADMIN_URL=                # base URL of the separate staff panel; /login links to {url}/sign-in?role=employee|admin (empty → /login/staff "coming soon")
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/track
TRACKING_PEPPER=                      # server only; 32+ random bytes, mixed into token + DOB hashes
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=            # server only
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=
IP_HASH_SALT=                         # server only; 32+ random chars, mixed into enquiries.ip_hash
ENQUIRY_DRY_RUN=                      # "1" = accept enquiries without saving (local testing; ignored on Vercel production)
RESEND_API_KEY=                       # server only
ALERT_FROM_EMAIL=                     # sender of alert emails, on a domain verified in Resend
ENQUIRY_ALERT_EMAIL=
SENTRY_DSN=
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_WHATSAPP_NUMBER=
```

Validate env vars at boot with Zod (`src/lib/env.ts`). Fail the build if any required var is missing.

## 4. Auth: who can see what

**Visitors:** no auth anywhere on the public site.

**Customers, method A: tracking link (main).**
- Token: `crypto.randomBytes(32).toString('base64url')`. Stored as `sha256(token + TRACKING_PEPPER)` in `tracking_links.token_hash`. The raw token exists only in the link staff send. Tokens are created by the **admin project**; this repo only verifies them.
- `POST /api/track/verify` with `{ token, dob? | panLast4? }`:
  1. Rate limit: 10 requests / 10 min per IP, and per token.
  2. Look up the link by hash (service-role client, server only). Reject if not found, revoked, expired, or `failed_attempts >= 5` (same generic message for not-found and expired, to avoid leaking which links exist).
  3. Compare the answer with `customers.dob_hash` / `customers.pan_last4_hash` (stored as `sha256(value + TRACKING_PEPPER)`; compare with `timingSafeEqual`). On failure, increment `failed_attempts`; lock at 5.
  4. On success: reset attempts, create a `tracking_sessions` row (random session id, stored hashed, `expires_at = now() + 12h`, tied to `tracking_link_id`), and set cookie `nm_track` = session id (`httpOnly; Secure; SameSite=Lax; Path=/track; Max-Age=43200`). Write an audit log.
- `getTrackedAccess()` (server helper): reads the cookie, looks up the session by hash, checks expiry and that the link is still valid, and returns `{ customerId, applicationIds: [id] }`. Every tracking-page read, upload-url and view-url call goes through it.
- Because link users have no JWT, tracking pages read data **on the server with the service-role client, filtered strictly by `getTrackedAccess()`**. Never send the service-role client or raw rows to the browser. Return only whitelisted fields (DTOs), never internal columns.
- Logout deletes the session row and clears the cookie.

**Customers, method B: Google sign-in (optional, Clerk).**
- Enable only the Google social connection for customers in Clerk (no phone, no email/password sign-up for customers). Production needs your own Google OAuth client ID and secret.
- After sign-in, `/track/google` runs a server action: take the Clerk user's **verified** primary email, find `customers` where `lower(email) = lower(that)`; if exactly one match and `clerk_user_id` is null, set it (link once). If already linked to a different Clerk user, refuse and show the "no match" message. Set `publicMetadata.role = 'customer'` via the Clerk backend SDK.
- Use **Clerk's native Supabase integration** so Google-signed-in customers read through RLS (`auth.jwt()->>'sub'` = Clerk user ID). Add the custom session claim `app_role` = `{{user.public_metadata.role}}`. Don't name it `role`, because Supabase reserves that claim.
- `middleware.ts`: `clerkMiddleware` runs on `/track/google` and `/track/view(.*)`. The view pages accept **either** a valid tracking session cookie **or** a Clerk session with `app_role = 'customer'`. Staff roles that land here see "Please use the staff panel."

**Staff:** sign in to the admin project with Clerk email + password. Nothing staff-related is built here.

## 5. Data access rules

- Public pages are static (SSG/ISR). No database calls at render time except city/loan content (which lives in `site.ts`, not the DB).
- Enquiry insert (`POST /api/enquiry`, used by the free-consultation forms, the home band, the loan-card dialog, the loan-page form and the contact form): same-origin check → 16 KB body limit → Zod validation (`src/lib/validators.ts`, shared with the forms) → honeypot → Turnstile siteverify (`src/lib/turnstile.ts`) → rate limit 3 / 10 min per hashed IP (`src/lib/ratelimit.ts`) → insert with the **service-role client on the server** (`src/lib/supabase/admin.ts`). All of these files are `server-only`. Fails closed: if Turnstile, Upstash or Supabase isn't configured or errors, the API returns 503 and nothing is saved (in `next dev` it accepts without saving). The response never echoes database data. The `enquiries` table has no insert policy for anon users.
- Complaint insert (`POST /api/grievance`, the form on `/grievance`): the same checks in the same order (shared in `src/lib/api-guard.ts`), with a rate limit of 3 / hour per hashed IP. `src/lib/mask.ts` hides Aadhaar, PAN and card numbers in the message before the insert. The database makes the reference number (`NM-G-2026-0001`), the only thing sent back. After the response, `src/lib/grievance-alert.ts` emails the grievance officer (address from `getSiteSettings()`) through Resend with the reference number and type only, no personal details. If the email can't be sent, the complaint is still saved and the server logs a warning. A filled honeypot is refused, not faked as a success.
- Tracking reads: Google users go through the Clerk-scoped client (RLS). Link users go through server-only service-role reads filtered by `getTrackedAccess()`. Either way, return whitelisted fields only.
- Document upload:
  1. `POST /api/documents/upload-url` with `{ applicationId, requirementId, fileName, mimeType, size }`.
  2. Server checks: `getTrackedAccess()` or Clerk customer session covers this application, requirement belongs to it, mime ∈ {application/pdf, image/jpeg, image/png}, size ≤ 10 MB.
  3. Server creates the path `customers/{customerId}/{applicationId}/{uuid}.{ext}` and returns `createSignedUploadUrl`.
  4. Client uploads directly to Storage.
  5. `POST /api/documents/confirm`: server reads the object's first bytes and checks magic numbers (PDF `%PDF`, JPEG `FF D8 FF`, PNG `89 50 4E 47`). If it doesn't match, delete it and return an error. If OK, insert a `documents` row (status `uploaded`) and write an audit log.
- View: `POST /api/documents/view-url` checks ownership and returns a 60-second signed URL. Never cache it.
- The bucket `customer-documents` is **private**. No public policies at all.

## 6. Security checklist

- [ ] HTTPS only, HSTS (`max-age=63072000; includeSubDomains; preload`)
- [ ] Security headers in `next.config` `headers()`: CSP (nonce-based for scripts; allow Clerk, Turnstile, GA, Supabase, Sentry domains only), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(self), geolocation=(), microphone=()`, `frame-ancestors 'none'`
- [ ] RLS enabled on **every** table (DATABASE.md). A test script tries to read another customer's rows with a customer token and must fail.
- [ ] Service role key only in files marked `import 'server-only'`
- [ ] Zod validation on every API route and server action, on both input and output shape
- [ ] Rate limits: enquiry 3/10min/IP; grievance 3/hour/IP; track/verify 10/10min per IP and per token; upload-url 30/hour/session; view-url 120/hour/session
- [ ] Tracking links: hashed tokens, 5-attempt lockout, expiry, revocation; `/track/*` sends `X-Robots-Tag: noindex, nofollow` and `Referrer-Policy: no-referrer`; no third-party scripts (GA, etc.) on `/track/*`
- [ ] Turnstile on enquiry, contact and complaint forms (server-side verification)
- [ ] No PII in URLs, logs or analytics events (mask phone numbers in logs: `98******21`)
- [ ] Sentry `beforeSend` scrubs phone numbers, names and document paths
- [ ] Audit log row for every document upload, view and delete
- [ ] Dependency audit (`pnpm audit`) clean before launch. Enable Dependabot.
- [ ] Cloudflare WAF: managed rules on, bot fight mode on, rate rule on `/api/*`
- [ ] Error pages never leak stack traces
- [ ] Consent stored with timestamp and IP hash on enquiries (DPDP)

## 7. SEO

- `generateMetadata` per page with title, description, canonical, and OG/Twitter tags. A dynamic OG image (`opengraph-image.tsx`) in brand style: black, gold serif title, rhino line art.
- JSON-LD: `FinancialService` + `LocalBusiness` (home, contact, city pages), `FAQPage` (pages with FAQs), `BreadcrumbList` (inner pages). Don't use `FinancialProduct` with rates we don't control.
- `sitemap.ts` (all static routes), `robots.ts` (disallow `/track`, `/api`).
- Semantic HTML: one `h1` per page, logical heading order. Animated text must stay real text in the DOM (SplitText keeps it accessible; add `aria-label` on split containers).
- Image `alt` text written in CONTENT style.
- Core Web Vitals targets: LCP < 2.5s, CLS < 0.05, INP < 200ms.

## 8. Backups & ops

- Daily `pg_dump` of the Supabase DB to Cloudflare R2 (GitHub Action on a cron schedule with secrets). Keep 30 days.
- Weekly copy of the storage bucket to R2.
- Uptime check (Better Stack or similar) on `/` and `/api/health`.
- Preview deployments per branch on Vercel; production from `main`.

## 9. Shared with the admin project

- The same Supabase schema and migrations live in a separate `nm-database` folder or repo (Supabase CLI migrations). Both apps generate types from it with `supabase gen types typescript`.
- Never change a table from this project without a migration that the admin project also receives.

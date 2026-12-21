# CLAUDE.md — Northeast Magnate Website

You are building the public website and "Track my loan" pages for **Northeast Magnate**, a loan Direct Selling Agent (DSA) firm in Northeast India. They help people get home, business, personal and other loans from banks and NBFCs. They are **not a lender**.

This repo is the **website + loan tracking only**. Visitors never need to log in. Only existing customers use "Track my loan" (a secure WhatsApp link with a DOB/PAN check, or optional Google sign-in). The admin / employee / field-staff panel is a **separate project** that shares the same Supabase database. Do not build any staff features here.

## Read these before writing code (in this order)

1. `docs/PRD.md` — what we are building and why
2. `docs/DESIGN.md` — creative direction, design system, every section's layout
3. `docs/MOTION.md` — Motion setup, Reveal / RevealStagger, performance rules
4. `docs/CONTENT.md` — all page copy (use it word for word; don't invent copy)
5. `docs/TECH.md` — stack, folder structure, security, SEO, env vars
6. `docs/DATABASE.md` — shared schema and row-level security policies
7. `docs/ASSETS.md` — images, logo vector, fonts, icons

Reference images are in `docs/assets/`. Look at them.

## The bar

This must look like a **$10,000 bespoke website**, not a template, and it must feel **light and fast** on a mid-range phone. Premium comes from typography, spacing, photography and restraint, not heavy effects (see DESIGN.md and MOTION.md):

- A calm **night-hills hero**: centred serif headline, warm gold light rising from the valley behind the hills.
- Editorial typography: classic serif headlines with *italic gold accent words*.
- Thin gold **line art** that matches the rhino logo (static).
- An EMI calculator that feels like a **precision instrument**, not a form.
- Motion is limited to a short fade-and-rise on load and once-only scroll reveals. No custom cursor, smooth-scroll library, canvas, pinning, scrubbing, loops, blend modes or large blurs.

## Rules

- TypeScript strict. No `any`.
- Use only the colours, fonts and spacing in DESIGN.md. Gold is an accent, never a fill for large areas.
- Every animation: transform/opacity only, respects `prefers-reduced-motion`, follows docs/MOTION.md (Motion is the only animation library; use `Reveal` / `RevealStagger`).
- Mobile first. The mobile version is designed, not just squeezed (see the mobile notes in DESIGN.md).
- Never invent statistics, bank partners, interest rates or testimonials. Use the clearly marked placeholders from CONTENT.md (`[[PLACEHOLDER: …]]`) and render them in a way that's easy to find and replace (all in `src/content/site.ts`).
- Security rules in TECH.md are not optional. Customer documents are never public.
- Never put secret keys in client code. Never use the Supabase service role key outside server-only files.
- Before using any library API you are unsure of, check its current docs.

## Build order (stop and show me after each phase)

1. **Foundation**: Next.js setup, Tailwind tokens, fonts, layout shell, header, footer. (Done.)
2. **Hero**: centred hero over the graded hills with the valley glow. (Done; no preloader.)
3. **Home page sections** in order: Manifesto → Loan types → The Climb (steps) → EMI calculator → Why us bento → Partners → Proof → Coverage map → FAQ → Final CTA.
4. **Inner pages**: loan type template + 6 loan pages, About, Contact, city pages, legal pages.
5. **Track my loan**: `/track` landing, tracking-link verification + session, optional Google sign-in (Clerk), application view, status timeline, document upload. No SMS OTP anywhere.
6. **Hardening**: security headers, rate limits, Turnstile, SEO, sitemap, schema, Lighthouse pass, accessibility pass.

## Definition of done (per phase)

- `pnpm build` passes with zero type errors and zero lint errors.
- Works at 360px, 768px, 1280px, 1920px widths.
- Lighthouse mobile: Performance ≥ 85, Accessibility ≥ 95, SEO 100, Best Practices ≥ 95.
- Reduced-motion mode shows all content with no broken layouts.
- No console errors.

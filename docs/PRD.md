# PRD — Northeast Magnate Website & Loan Tracking

**Version:** 1.0 · **Owner:** Habib Tanwir (developer) · **Client:** Northeast Magnate (est. 2025)
**Tagline:** We Serve Mankind

---

## 1. Background

Northeast Magnate is a loan DSA (Direct Selling Agent) firm in Northeast India. They don't lend money themselves. They find customers who need loans, help them pick the right bank or NBFC, collect and prepare their documents, submit the file, and follow up until the loan is disbursed. The bank pays them a commission.

Most local DSAs in Assam have no proper website — just IndiaMART listings or a Facebook page. A premium website with simple online loan tracking will make Northeast Magnate look like the most trustworthy loan partner in the region.

## 2. Goals

| Goal | How we measure it |
|---|---|
| Look premium and trustworthy | Client approval; visitors stay > 60s on the home page |
| Generate loan enquiries | Enquiry form submissions + WhatsApp clicks per month |
| Reduce back-and-forth on documents | Existing customers upload documents themselves via their tracking link |
| Rank locally on Google | Top 10 for "home loan Silchar", "loan agent Silchar", "business loan Guwahati" within 6 months |
| Show customers where their loan is | Customers check status via "Track my loan" instead of calling |

**Key principle: visitors never need to log in.** Browsing, the EMI calculator, and sending an enquiry are all open. Only existing customers (whose loan file staff have already created in the admin panel) use "Track my loan", like a parcel tracking page.

## 3. Non-goals (not in this project)

- Admin panel, employee panel, field staff app, attendance, GPS tracking → **separate project** (same database).
- Taking payments or charging fees online.
- Instant loan approval or credit score checks (we are not a lender).
- Blog CMS (phase 2, optional).
- Assamese / Bengali language versions (phase 2; build i18n-ready text structure now).

## 4. Users

1. **Visitor / potential borrower**: salaried person, shop owner, small business owner, or family buying land or a house in Silchar, Guwahati and the wider Northeast. Mostly on mobile, often on slow 4G. Not technical. Wants to know: can I get a loan, how much, what documents, can I trust these people.
2. **Customer** (signed-in borrower): has an active application. Wants to see the status, know which documents are pending, upload them, and contact their advisor.
3. **Northeast Magnate staff**: don't use this site except to see enquiries arrive in the admin panel (separate project).

## 5. Site map

```
/                         Home (the showpiece)
/loans                    All loan types
/loans/home-loan
/loans/loan-against-property
/loans/business-loan
/loans/personal-loan
/loans/car-loan
/loans/vehicle-refinance
/loans/education-loan
/loans/construction-equipment-loan
/loans/existing-loan      Existing home loan / LAP: takeover, top-up, ROI review (?tab=home|lap)
                          (/loans/balance-transfer 301-redirects here)
/login                    Sign-in chooser: customer → /track, staff → separate admin panel (noindex)
/emi-calculator           Standalone calculator page (SEO)
/about
/contact
/home-loan-silchar        City landing pages (SEO)
/home-loan-guwahati
/loan-agent-silchar
/privacy-policy
/terms
/refund-policy            Service fee and refund terms
/grievance                Grievance officer and complaint process
/track                    "Track my loan" landing: explains how to get a link + Google sign-in button
/track/[token]            Tracking link entry → identity check (DOB or PAN last 4)
/track/view               Application view (status, documents, upload), session-protected
/track/google             Google sign-in callback landing (Clerk)
```

Loan types and cities are **placeholders until the client confirms**. Keep them in `src/content/site.ts` so they're easy to change.

## 6. Features

### 6.1 Public website

**F1. Home page**: full section list and layout in DESIGN.md §6. Must include:
- Hero with primary CTA "Book free consultation" (opens the enquiry form in a glass dialog / scrolls to the form) and secondary "Talk on WhatsApp".
- Header: a small "Track my loan" text link (→ `/track`) for existing customers. Not a main CTA.
- Loan types, how it works, EMI calculator, why choose us, lender partners, proof, coverage map, FAQ, final CTA.

**F2. Loan type pages** (one template, eight pages, plus the existing-loan takeover page), each with:
- Hero with loan name, one-line promise, and CTA.
- Who it's for (3–4 profiles: salaried, self-employed, business owner, etc.).
- Document checklist, with tabs for salaried vs self-employed.
- Embedded EMI calculator, prefilled with sensible defaults for that loan type.
- FAQ specific to that loan type.
- Enquiry form, prefilled with the loan type.
- FAQPage + FinancialProduct schema markup.

**F3. EMI calculator**:
- Inputs: loan amount (₹50,000 – ₹5 crore), interest rate (6% – 24%), tenure (6 months – 30 years, toggle years/months).
- Outputs: monthly EMI, total interest, total payable, principal vs interest split bar, and an optional amortisation table (yearly, collapsible).
- Formula: `EMI = P × r × (1+r)^n / ((1+r)^n − 1)` where r = monthly rate. Unit test it.
- Indian number formatting (₹12,34,567), plus words ("12.3 lakh", "1.2 crore").
- Note under results: "This is an estimate. Final EMI depends on the lender's approval and rate."

**F4. Enquiry form**: used on home, loan pages, contact and city pages.
- Fields: full name, mobile (10-digit Indian, validated), city/district (select plus "Other"), loan type (select), approximate amount (optional), preferred call time (optional), message (optional), consent checkbox (required, links to privacy policy).
- Cloudflare Turnstile. Server-side Zod validation. Rate limit: 3 per IP per 10 minutes.
- On success: thank-you state with a "Chat on WhatsApp now" button. Row inserted into `enquiries` (admin panel picks it up).
- No email or SMS to the customer in v1. Optional email alert to the client (Resend).

**F5. WhatsApp button**: floating on mobile, in the header on desktop. Opens `wa.me/<number>?text=` with a prefilled message that includes the page they're on.

**F6. Contact page**: phone, WhatsApp, email, office address, embedded map (lazy-loaded), office hours, enquiry form.

**F7. About page**: story, mission ("We Serve Mankind"), how DSAs work (in plain words), team placeholders, values, registration details placeholder.

**F8. City landing pages**: unique copy per city (no copy-paste duplicates), local FAQs, LocalBusiness schema, enquiry form.

**F9. Legal & compliance**:
- Privacy policy (written for India's DPDP Act: what we collect, why, how long, how to delete, grievance contact).
- Terms.
- Refund policy (`/refund-policy`): what the service fee covers, and the refund (minus the File Preparation Charge) if the bank rejects the application. Link it from the payment step and from receipts when those are built.
- Grievance page with the grievance officer's name, email, phone and response time.
- Footer disclosure on **every page**: "Northeast Magnate is a Direct Selling Agent (DSA). We are not a lender. Loans are approved and given by our partner banks and NBFCs, subject to their terms." Plus a link to the list of lending partners.

### 6.2 Track my loan (existing customers only)

No sign-up, no SMS OTP. Customers get access in one of two free ways.

**T1. Secure tracking link (main method)**
- Staff click "Send tracking link" on an application in the admin panel. The server creates a long random token (32+ bytes, URL-safe), stores **only its SHA-256 hash** in `tracking_links`, and returns the link `https://<domain>/track/<token>`. Staff send it on WhatsApp (the admin panel opens `wa.me` with a prefilled message).
- Customer opens the link → **identity check**: enter date of birth (DD/MM/YYYY) **or** last 4 characters of PAN (whichever staff recorded; DOB preferred).
- On success: the server creates a session (signed, httpOnly, Secure, SameSite=Lax cookie, 12-hour expiry) tied to that tracking link and redirects to `/track/view`. The token is removed from the URL.
- Lockout: 5 wrong attempts → link locked; customer sees "Please contact your advisor for a new link." Staff can unlock or reissue.
- Link validity: 90 days by default (configurable), revoked automatically when the application is closed, disbursed + 30 days, or when staff revoke/reissue.
- One link = one application. A customer with two applications gets two links (or uses Google sign-in to see both).

**T2. Google sign-in (optional, via Clerk)**
- On `/track`, a "Continue with Google" button (Clerk social connection, free).
- After sign-in, we match the Google account's **verified email** to `customers.email` (staff record the customer's email in the admin panel). If matched, link `customers.clerk_user_id` once and show all their applications. If not matched: "We couldn't find a loan file for this email. Ask your advisor to add your email, or use the tracking link they sent you."
- Customers never create an account here from scratch; there is no onboarding form.

**T3. `/track` landing page**
- Short explanation: "Already working with us? Open the tracking link your advisor sent on WhatsApp, or continue with Google."
- Google button + "Didn't get a link? Message us on WhatsApp" button.
- Visitors who aren't customers yet see a clear "New here? Book free consultation" link to the enquiry form.

**T4. Application view (`/track/view`)**
- Header: loan type, requested amount, lender (if assigned), assigned advisor's first name with Call and WhatsApp buttons.
- Status timeline: Enquiry received → Collecting documents → Submitted to bank → Under bank review → Sanctioned → Disbursed (or Closed / Not approved, with a plain-words note).
- Amounts shown: requested, sanctioned, disbursed. **Never** show internal fields (logged-in amount, internal remarks, commission).
- Document checklist with statuses: Pending / Uploaded / Verified / Needs re-upload (with reason).
- Upload: PDF, JPG, PNG, max 10 MB, image compression on the client, camera capture on mobile. Flow: server checks session owns the application → issues signed upload URL to a private bucket → client uploads → server verifies file type by magic bytes → records the document + audit log.
- View own uploads via 60-second signed URLs. Delete allowed only while status is "Uploaded".
- Google-signed-in customers with several applications see a list first, then pick one.
- "Log out" clears the session cookie (tracking link) or signs out of Clerk (Google).

**T5. Privacy**
- Tracking pages send `X-Robots-Tag: noindex, nofollow` and `Referrer-Policy: no-referrer` (so the token never leaks to third parties). No analytics scripts on `/track/*` pages.
- "Request deletion of my data" button creates a `deletion_requests` row for staff.

### 6.3 Shared with the admin project

- Same Supabase project and schema (DATABASE.md).
- Same Clerk instance. Staff sign in to the **admin panel** with email + password (roles in Clerk `publicMetadata.role`: `employee` | `field` | `admin`). Customers who use Google sign-in get `role: customer`.
- The admin panel owns creating customers/applications, recording DOB/PAN-last-4/email, and creating, sending, revoking tracking links. This site only verifies them.

## 7. Non-functional requirements

| Area | Requirement |
|---|---|
| Performance | LCP < 2.5s on mid-range Android over 4G; home page JS < 250 KB gzipped (including Motion); hero image ≤ 180 KB AVIF |
| Accessibility | WCAG 2.2 AA; full keyboard navigation; visible focus rings (gold); contrast ≥ 4.5:1 for body text |
| Motion | Everything readable with `prefers-reduced-motion: reduce` |
| Security | See TECH.md §6. OWASP Top 10 covered. No public document URLs ever |
| SEO | Unique titles and descriptions, OG images, sitemap, robots, schema (FinancialService, LocalBusiness, FAQPage, BreadcrumbList) |
| Browsers | Last 2 versions of Chrome, Safari (iOS 16+), Firefox, Samsung Internet |
| Uptime | Vercel + Supabase managed; daily DB backup to Cloudflare R2 |

## 8. Analytics & tracking

- GA4 + Google Search Console. Events: `enquiry_submit`, `whatsapp_click`, `call_click`, `emi_calculated`, `track_page_open`. (No analytics on `/track/*` pages beyond this one anonymous event on the `/track` landing.)
- Cookie and consent banner only if non-essential tracking is enabled. Default to privacy-preserving.

## 9. Open questions for the client

1. Exact loan products offered and lender partners (with permission to show their logos).
2. Cities and districts covered.
3. Office address, phone, WhatsApp number, email, office hours.
4. Grievance officer name and contact.
5. Business registration details (GSTIN or registration number) to display.
6. Real numbers for the stats section (loans facilitated, customers served), or remove that section until available.
7. 3–6 real customer testimonials with written permission (or remove until available).
8. Team photos and names for the About page (optional).

## 10. Milestones

| # | Milestone | Shown to client |
|---|---|---|
| M1 | Design system + home hero live on preview URL | ✓ |
| M2 | Full home page | ✓ |
| M3 | All inner pages | ✓ |
| M4 | Track my loan (tracking link + Google sign-in) | ✓ |
| M5 | Hardening, SEO, launch on domain | ✓ Launch |

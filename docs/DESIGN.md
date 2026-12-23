# DESIGN.md — Northeast Magnate

> **Direction (Dec 2026): light, clean, classic.** The site must feel calm and fast on a mid-range Android phone. Premium comes from typography, spacing, photography and restraint, not from heavy effects. Every section follows the performance rules in MOTION.md.

## 1. Creative concept: "The Ascent"

The logo is a rhino charging up a rising zig-zag arrow. The rhino is the Northeast's own animal (Kaziranga). It stands for strength, steadiness and protection. The arrow is progress. So the whole site tells one story: **we walk beside you as your life moves upward.**

How the story shows up:

- **Night over the hills.** The setting is the Northeast at dusk: tea-garden ridges and warm light rising from the valley. It's dark and calm. Gold light means hope and guidance.
- **Editorial, not techy.** Typography feels like a private bank or a luxury magazine: classic serif headlines with *italic gold accent words*. No neon, no purple gradients, no crypto look.
- **Line art.** Icons and small illustrations use the same thin, rounded line style as the rhino in the logo. The zig-zag arrow can appear as a **static** decorative line (an SVG divider or a section accent), never as a scroll-drawn path.

Words that should describe the result: **calm, premium, trustworthy, local, confident, fast.**
Words that must NOT: flashy, crypto, gamer, generic SaaS, cheap gold, laggy.

## 2. References (in `assets/`) and what to take from each

| Reference | Take this | Don't take |
|---|---|---|
| `ref-apogee-hero.jpg` (Apogee) | Atmospheric full-bleed photography; restraint | The red colour, the stormy sea, effects |
| `ref-airside.png` (AirSide) | Serif headline with an italic word; tiny meta labels ("■ Where we invest"); live clock in the header | The blue sky palette |
| `ref-lumo-split.jpg` (Lumo) | Split layout with an image panel and stacked cards; big serif statement with an italic second line | The lime green |
| `ref-zenith-bento.jpg` (Zenith) | Bento grid of mixed cards (photo card, stat card, dark product card); phone mockup | The bright blue and green |
| `ref-kucoin.png` (KuCoin) | Dark landscape photography with serif headlines; trust section built as an accordion list | Crypto content |

## 3. Colour system

The logo is champagne gold on near-black. We add one quiet atmospheric tint, **Night Tea**, a deep green-black taken from tea hills at night.

```css
:root {
  /* Ink: backgrounds */
  --ink-950: #060607;   /* page background */
  --ink-900: #0B0B0D;   /* alternate section bg */
  --ink-850: #101013;   /* cards */
  --ink-800: #16161A;   /* raised cards, inputs */
  --ink-700: #1F1F24;   /* hover on raised */

  /* Night Tea: atmosphere only (image grading, gradients) */
  --tea-900: #0A1412;
  --tea-700: #12231F;
  --tea-500: #1E3A33;

  /* Gold: from the logo */
  --gold-50:  #FBF5E4;
  --gold-100: #F4E8C8;
  --gold-300: #E4CD96;  /* main accent */
  --gold-500: #C9A86A;
  --gold-700: #8C7244;
  --gold-line: rgba(228, 205, 150, 0.14);  /* hairline borders */
  --gold-glow: rgba(228, 205, 150, 0.18);

  /* Text */
  --text-hi: #F3EEE2;   /* headings */
  --text-md: #B8B1A2;   /* body */
  --text-lo: #77716A;   /* meta, captions */
  /* One-off: muted headline line in the hero: #8F887B */

  /* Status (tracking pages only) */
  --ok: #8CCB9F;  --warn: #E7BE6B;  --bad: #E48A7A;  --info: #9DB7D9;
}
```

**Gold gradient** for the italic accent words and large numbers:
```css
--gold-grad: linear-gradient(180deg, #FBF5E4 0%, #E4CD96 48%, #B48F55 100%);
```

**Rules**
- Gold covers less than 8% of any screen: accent words, thin lines, primary buttons, key numbers.
- Never put gold text on light backgrounds. There are no light sections.
- Body text is always `--text-md` on ink. Never pure white text, never pure black backgrounds.
- **No grain overlay, no blend modes.** Richness comes from the photography and the warm glows.
- Glows are **plain CSS radial-gradients** (no `filter: blur`, no SVG filters).

## 4. Typography

| Role | Font | Notes |
|---|---|---|
| Display / headlines | **Instrument Serif** (regular + italic) | Letter-spacing −0.02em. Italic accent words get the gold gradient. |
| Body / UI | **Manrope** (400, 500, 600) | Header nav links: 15px, 500. |
| Meta / numbers / labels | **Geist Mono** (400, 500) | Uppercase labels with 0.14em letter-spacing; clocks; figures in cards. |

Loaded through `next/font/google` with `display: swap`, subset `latin`.

**Type scale** (smaller and more classic; fluid with `clamp`):
```
display-xl  clamp(2.6rem, 5.2vw, 5rem)    / 1.02   Instrument Serif   (hero, final CTA)
display-l   clamp(2.25rem, 4.2vw, 4rem)   / 0.95
display-m   clamp(2rem, 3.4vw, 3.25rem)   / 1.0    (section titles)
display-s   clamp(1.5rem, 2.2vw, 2rem)    / 1.05   (card titles)
body-l      1.0625rem / 1.6  Manrope
body        1rem      / 1.65
body-s      0.875rem  / 1.55
label       0.75rem   / 1.2  Geist Mono, uppercase, tracking 0.14em
figure-xl   clamp(3rem, 6vw, 5.5rem) Instrument Serif, tabular numbers
```

**Headline pattern.** Every section title has one or two words in *italic gold*:
"Loans that move your life *upward*." / "Many banks. *One* honest advisor." / "From first call to *money in hand*."

## 5. Layout, spacing, shape

- 12-column grid, max width 1440px, side padding `clamp(20px, 5vw, 80px)`.
- Section vertical padding `clamp(96px, 14vh, 200px)`. Generous space is part of the premium feel.
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Radius: cards 20px, buttons fully round (pill), inputs 14px, images 24px.
- Borders: 1px `--gold-line`. Hover: border goes to `--gold-500` at 40%.
- **Cards are solid** (`--ink-850` / `--ink-800` with a hairline border). `backdrop-filter` is allowed only on small elements (a pill or a chip), never on cards, sections, the header or anything large.
- Meta labels above sections, AirSide style: `■ HOW IT WORKS` (the square is 6px gold).

## 6. Home page, section by section

Every section below the hero uses `<Reveal>` / `<RevealStagger>` (MOTION.md §2): content fades in and rises once. No pinned or horizontally scrolled sections, no canvases, no scroll-scrubbed drawing.

### 01 · Hero (built)
- **Centred text**, top to bottom: a small pill label `■ EST. 2025 · ASSAM & THE NORTHEAST` (Geist Mono, hairline border, solid ink fill); the two-line headline (line 1 "Loans that move" in `#8F887B`, line 2 "your life *upward.*" in `--text-hi` with "upward." in italic gold); the sub text (max 46ch); the two buttons ("Book free consultation →" gold pill, "Talk on WhatsApp" ghost pill); a static row of Geist Mono links: HOME LOAN · BUSINESS LOAN · PERSONAL LOAN · LOAN AGAINST PROPERTY (gold underline on hover).
- **Background**: ink `#060607`; the `hero-hills` image anchored to the bottom, full width, `object-fit: cover` (colour grade `saturate(0.85) sepia(0.1)` is baked in by `scripts/optimize-images.ts`, not a live filter); one soft gold glow (plain radial-gradient) behind the lowest point of the ridges, like warm light rising from the valley; a fade from transparent to `#060607` over the bottom 15%.
- **Height**: 100svh on desktop (min 680px); auto with comfortable padding on mobile.
- **Motion**: only the load entrance (MOTION.md §3, Motion `HeroIntro`). No idle loops, no parallax, no scroll effects.
- **Mobile**: buttons stack full width; the link row becomes a two-column grid without separators.

### 02 · Manifesto
- `--ink-950`. A single large Instrument Serif paragraph (display-m) spanning 10 columns:
  > "Getting a loan shouldn't feel like a fight. We sit on *your side* of the table. We talk to the banks, chase every document, and explain every step in plain words. You just sign."
- Label `■ WHY WE EXIST` and a small static rhino-head line icon to the right.
- Reveal: the paragraph fades and rises once (no word-by-word scrubbing).

### 03 · Loan types
- Title: "Every kind of loan. *One* trusted door."
- Tabs (gold sliding pill): **All** · **For families** · **For business** · **Existing loan** (CONTENT.md "Loan types").
- **All tab, desktop (1024px+)**: a 3 × 3 grid of tall cards (aspect 4:5): the eight loans plus a "Not sure *which* loan?" card, inside a 1400px-wide grid with 24px gaps. **Tablet**: 2 columns. **Mobile**: a native horizontal swipe carousel (CSS scroll-snap, peeking next card), no JS; the "Not sure" card is last. Under the grid, a link switches to the Existing loan tab.
- **For families / For business**: the matching loans plus the "Not sure" card.
- **Existing loan tab**: the two takeover cards (Home Loan *Takeover*, LAP *Takeover*, numbered `01 / 02`) and an info card "One loan, *three* options" (Takeover · Enhancement · ROI review) linking to `/loans/existing-loan`. No "Not sure" card on this tab.
- Each loan card: editorial photo (graded dark, gradient to black at the bottom), `01 / 08` in Geist Mono, loan name in display-s with its italic word, one line on who it's for, a thin gold line-art icon top right, and "Explore →".
- The "Not sure" card (always last, under the All, For families and For business tabs): same size and frame, no photo. `#0B0B0D` with a soft gold radial glow at the top, a thin gold line-art question mark (64px) in the centre, the title, a muted line and a gold pill "Book free consultation →" that opens the "Call me now" form in a dialog.
- Hover (desktop): the image scales to 1.04 (transform) and the arrow nudges right. Cards reveal with a small stagger.

### 04 · How it works: "The Climb"
- Title: "From first call to *money in hand.*"
- A **static** zig-zag line (the logo arrow, as an inline SVG) runs diagonally behind 4 steps placed at its peaks (vertical down the left edge on mobile). Each step: a number (figure-xl, gold gradient), a title and 2 lines of body:
  1. **Tell us what you need**: one call or form, no paperwork yet.
  2. **We compare the banks**: we match you with the lenders most likely to say yes.
  3. **We prepare your file**: we collect, check and submit your documents.
  4. **Money in your account**: we follow up with the bank until disbursal.
- Steps reveal one after another as the section enters (once).

### 05 · EMI calculator
- Title: "Know your EMI *before* you apply."
- Two solid panels on `--ink-900`:
  - **Left: controls.** Three sliders (amount, rate, tenure): thin 2px track with a gold fill, round thumb with a gold ring, value shown in Geist Mono, plus an inline field to type the value. Years/months toggle.
  - **Right: the readout.** A semicircle gold arc gauge (static SVG; the arc length updates with the value), monthly EMI in figure-xl gold gradient, total interest, total payable, and the amount in words ("₹ 28 lakh"). "See yearly breakdown" opens a table. CTA: "Book free consultation →".
- Values update instantly; at most a short opacity/transform transition on the numbers. No odometer rolling.
- Disclaimer in `--text-lo`.

### 06 · Why us: bento grid
- Title: "Many banks. *One* honest advisor."
- Bento layout (desktop 12 cols × 3 rows), solid cards:
  - **A (6×2) Doorstep across the Northeast**: a static dotted map of the NE states (pre-rendered SVG from `ne-dots.json`) with gold points on the cities served.
  - **B (3×1) Many lenders, one form**: lender logo chips in a static row.
  - **C (3×1) Document chase**: a checklist whose items tick once, one by one, when the card is revealed.
  - **D (3×2) Track it on your phone**: a phone mockup showing the "Track my loan" status timeline (real HTML, static).
  - **E (3×1) Your data stays private**: a line-art lock icon. "Your documents are stored privately and only seen by your advisor."
- Hover: border brightens to `--gold-500` at 40%. No cursor-following glows.
- **Mobile**: stacked cards, A first, then D, B, C, E.

### 07 · Lending partners
- Thin section. Label `■ WE WORK WITH`. A **static** row (wrapping grid on mobile) of monochrome lender logos in `--text-lo`; hover turns a logo `--gold-100`. No marquee.
- **Only real partners the client confirms.** Hidden by a feature flag in `site.ts` until then.

### 08 · Proof
- Background: a static image or CSS pattern of gold dots forming rolling hills (pre-rendered; no canvas).
- 3 counters (figure-xl): `[[PLACEHOLDER: loans facilitated]]`, `[[PLACEHOLDER: families helped]]`, `[[PLACEHOLDER: lender partners]]`. Shown as final numbers (an optional one-time count-up when revealed is fine; nothing looping).
- Testimonial cards in a static grid (2–3 columns desktop, swipe carousel on mobile): big serif quote with an italic phrase, name, town, loan type. **Placeholders until real testimonials arrive; feature-flag the section off if empty.**

### 09 · Coverage
- Split layout. Left: "Rooted in the *Northeast.*" plus a list of cities in Geist Mono, each with a small dot. Right: the larger static dotted NE map. Hovering a city highlights its dot (CSS only). No tilt.

### 10 · FAQ
- Title "Questions, *answered.*" Accordion like KuCoin's security list: full-width rows with hairline dividers, the question in display-s, and a plus icon that rotates to × (transform). Use `<details>`/`<summary>` or an accessible accordion; 8 questions from CONTENT.md.

### 11 · Final CTA
- The wordmark "NORTHEAST MAGNATE" in large outline text (1px gold stroke), static. A static rhino line-art mark above it.
- Headline: "Ready to take the *next step?*" Two CTAs (call back + WhatsApp). Phone number in big serif.

### Footer
- Four columns: brand (logo, tagline, short line), Loans, Company, Contact. Below: the DSA disclosure (PRD F9), lending partners link, grievance link, © 2025–current year.
- A bottom row in Geist Mono: `SILCHAR · ASSAM · INDIA` and the live clock.

## 7. Header

- Always visible (never hides on scroll). Transparent at the very top; past 20px it gets a solid `rgba(6,6,7,0.92)` background and a 1px `--gold-line` bottom border. No backdrop-filter.
- Left: rhino mark (44px tall; 36px on phones) + wordmark "NORTHEAST MAGNATE" (clamp(18px, 1.4vw, 22px); 16px on phones; italic gold, letter-spacing 0.12em). The wordmark hides between 1024 and 1279px. Centre: Home, Loans, EMI Calculator, Free Consultation, FAQ, About, Contact (14–15px Manrope 500); under 1440px About and Contact move into a "More" dropdown so the nav never wraps (the client asked for 1280px, but with the bigger logo all seven links only fit from 1440px). Right: "Login / Register" text link and the "Book free consultation" gold pill. "Track my loan" lives on /login and in the footer. Height stays 72px desktop / 64px mobile. Footer logo: mark 56px, wordmark 22px.
- Mobile: logo + menu button; the menu is a full-screen `<dialog>` that fades in.

## 8. Inner pages

- **Inner page hero**: shorter (about 60–70vh). Image panel on the right (Lumo split style) with 1–2 solid info cards. Serif headline on the left with breadcrumb meta.
- **Loan page body**: who it's for (4 line-art profile cards), documents (tabs, checklist rows with gold check icons), EMI calculator (compact), FAQ, enquiry form in a solid panel.
- **About**: manifesto-style opening; "What a DSA does" as a static 3-step diagram (You ↔ Northeast Magnate ↔ Banks); values in a bento; team grid (placeholders).
- **Contact**: split. Big phone and WhatsApp in serif on the left, form on the right, map below in a 24px-radius frame (lazy-loaded).

## 9. "Track my loan" UI

Same tokens, calm and tool-like.
- **`/track` landing**: centred solid card over the hero image. Title, a short line, then two options stacked: "Open the link your advisor sent on WhatsApp" (an explanatory row with a WhatsApp icon) and a "Continue with Google" button. Below: "Didn't get a link? Message us" and "New here? Book free consultation".
- **Identity check** (`/track/[token]`): solid card. "Hi {firstName}, please confirm it's you." Date of birth as three inputs (DD / MM / YYYY, numeric keypad on mobile) or PAN last 4 (uppercase, 4 boxes). Show remaining attempts only after a wrong try. Locked state: lock line icon plus the advisor's WhatsApp button.
- **Application view**: top bar with the logo and "Log out". Summary card, advisor card, status timeline, then documents.
- **Status timeline**: vertical. Completed steps: gold filled dot and solid line. Current step: a gold ring (static, no pulsing). Future steps: hollow dot and dashed line.
- **Document rows**: icon, name, status chip (status colours at 15% bg plus full-colour text), and an action button. The drop zone has a dashed gold border on drag-over. Upload progress is a thin gold bar (`transform: scaleX`).

## 10. Components

Button (primary gold pill: `--gold-300` bg, `--ink-950` text, hover `--gold-100` plus a short glint sweep via transform; ghost pill: hairline border), text links with an underline that scales in from the left (`.link-underline`, `.link-gold`), Input, Select, Slider, Tabs, Accordion, Dialog, Toast, Badge/Chip, Card, Sheet (mobile nav), Tooltip, Skeleton (static gold at 6%, no shimmer loop).

**Custom components**: `Logo`, `LiveClock`, `SectionLabel`, `Placeholder`, `Reveal` + `RevealStagger` (Motion scroll reveals), `EmiCalculator`, `ArcGauge` (static SVG), `DottedMap` (static SVG), `LoanIcon` (line icons).

## 11. Mobile design notes

- The hero headline fits in 2–4 lines at 360px.
- Sticky bottom bar on mobile (optional, after the hero): "Check offer" plus a WhatsApp icon button. Until then, a floating WhatsApp button sits bottom right.
- Use native swipe carousels (scroll-snap) instead of any pinned or horizontally scrolled section.
- Tap targets ≥ 44px. Inputs use 16px font (prevents iOS zoom).

## 12. Iconography

- Custom thin line icons: 1.5px stroke, round caps and joins, matching the rhino. Lucide at `strokeWidth={1.5}` for UI; custom SVGs for loan types (`src/components/brand/loan-icons.tsx`).
- Never use filled or multicolour icons.

## 13. Imagery direction

- Photos are graded dark and slightly green-black (Night Tea), with warm highlights. Bake grades into the files with `scripts/optimize-images.ts` (sharp); never apply live CSS filters to large images.
- People: real-looking Northeast Indian families, shop owners, young professionals, in natural light at golden hour or in warm interiors at night.
- Every image ships as AVIF/WebP through Next Image with correct `sizes`; the hero image stays under 200 KB.
- Full prompts for AI generation are in ASSETS.md.

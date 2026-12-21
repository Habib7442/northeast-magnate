# MOTION.md — Light Motion Rules

Motion on this site is **light and quiet**. It should feel calm and instant on a mid-range Android phone over 4G. If an effect makes scrolling or typing feel heavier, remove it.

## 1. Stack: Motion only

- **Motion** (motion.dev), package `motion`. It is the **only** animation library; don't add any other animation or smooth-scroll library. (Motion uses `framer-motion` internally as its own dependency; never install or import `framer-motion` directly.)
- **Small bundle:** the root layout wraps the app once in `<MotionProvider>` (`src/components/motion/MotionProvider.tsx`), which is `<LazyMotion features={domAnimation} strict>`.
  - Use the `m` components everywhere: `import * as m from "motion/react-m"` → `m.div`, `m.li`, `m.p`…
  - Import hooks and helpers from `"motion/react"` (`useReducedMotion`, `stagger`, types).
  - **Never use `motion.div` / `motion.*`.** `strict` throws if one renders inside `LazyMotion`.
  - `domAnimation` covers animate, variants, exit, hover/tap/focus and `whileInView`. It does not include drag or layout animations, which we don't use.
- Motion components are client components. Keep sections as server components and put only the animated wrapper in a small `"use client"` file (as `HeroIntro` does).
- Shared values live in `src/lib/motion.ts`: `EASE_ASCENT = [0.22, 1, 0.36, 1]`, `riseVariants()`, `staggerVariants()`.
- **Native scrolling only.** No smooth-scroll.

## 2. The two reusable components (every section uses these)

From `src/components/motion/Reveal.tsx`:

| Component | What it does |
|---|---|
| `<Reveal>` | Wraps any content. Fades in and moves up **20px**, **once**, when it enters the viewport (`whileInView`, `viewport={{ once: true, amount: 0.2 }}`), 0.7s, ease `EASE_ASCENT`. |
| `<RevealStagger>` | Same as Reveal, for lists and grids: each child appears one after another with a **0.06s** stagger. `as="ul"`/`"ol"` wraps each child in an `<li>`; the default `as="div"` wraps each child in a `<div>` (use `itemClassName` for grid placement). |

```tsx
<Reveal><h2 className="display-m">Many banks. <span className="accent">One</span> honest advisor.</h2></Reveal>

<RevealStagger as="ul" className="grid gap-4 md:grid-cols-3">
  {cards.map((c) => <Card key={c.id} {...c} />)}
</RevealStagger>
```

Don't write one-off `whileInView` animations in sections. If a section needs something these two can't do, add a variant to `src/lib/motion.ts` and follow the rules below.

## 3. Hero load animation

`HeroIntro` + `HeroItem` (`src/components/sections/home/hero/HeroIntro.tsx`): the label, both headline lines, sub text, buttons and link row fade in and move up **16px** one after another: **stagger 0.08s, duration 0.6s, ease `[0.22, 1, 0.36, 1]`**. It's the only hero animation: no idle loops, no parallax, no scroll effects.

## 4. Reduced motion

- Every animated component reads `useReducedMotion()` from `motion/react`. When it is true, transitions have **zero duration**: no movement, content simply appears.
- The hidden starting state is the same for everyone, so the server HTML always matches the client (no hydration mismatches). Only the transition changes.
- Nothing waits on a long animation to become readable.

## 5. Rules (must follow, whole site)

- **Animate only `opacity` and transforms (`x`, `y`, `scale`).** Never animate `width`, `height`, `top`, `left`, `clip-path`, `filter`, colours or shadows with Motion.
- **No layout animations** (`layout`, `layoutId`) on large sections, and none are needed elsewhere.
- **No infinite loops** (`repeat: Infinity`): no marquees, breathing glows, twinkling, drifting or pulsing.
- **No scroll-linked animations** (`useScroll`, `useTransform` on scroll), no scrubbing, no pinning, no parallax.
- **No canvas animations.** Dotted maps, halftone hills and patterns are static SVG or images.
- **No `backdrop-filter` on large areas** (header, sections, cards); small pills/chips only. **No `filter: blur` on large elements**: glows are plain CSS `radial-gradient`s. **No `mix-blend-mode`**, no grain overlay.
- **No custom cursor, no magnetic buttons, no mouse parallax.**
- **Hover/focus micro-interactions** (link underlines scaling in, arrow nudges, a border or colour change) use short CSS transitions (0.3–0.45s) in `globals.css`. They are not Motion animations and must also stick to transform/opacity, except simple colour changes.
- **Images:** Next `<Image>`, AVIF/WebP (`images.formats` in `next.config.ts`), correct `sizes`, `preload` only on the hero image (Next 16 replaced `priority` with `preload`). Hero image under 200 KB. Bake colour grades into the file with `scripts/optimize-images.ts`, never a live CSS filter.
- Check with Chrome DevTools at 4× CPU throttle: scrolling must stay at 60fps with no long tasks over 50ms.

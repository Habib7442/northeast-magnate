# ASSETS.md — Images, Logo, Textures, Fonts

## 1. Logo → SVG (do this first)

The source logo is `assets/logo-source.png` (raster, gold on black). We need clean SVGs because the rhino **draws itself** with DrawSVG, which needs stroke paths, not filled shapes.

**Steps:**
1. Ask the client for the original vector file (AI/SVG/PDF) from their logo designer. That's the best option.
2. If there isn't one, rebuild the rhino as **stroke paths** by hand in Figma or Illustrator, tracing over the PNG. The logo is line art with rounded strokes, so it's quick: about 12–15 paths, each a single stroke with `stroke-linecap: round`, `stroke-linejoin: round`, and an even stroke width (about 6 units on a 512 viewBox).
3. Keep each logical stroke (back, head, horn, legs, tail…) as its own `<path>`, ordered in the drawing sequence from tail → back → head → horn → legs. That order is the preloader animation.
4. The arrow is separate: one polyline path (zig-zag) plus the arrowhead path.
5. Export:
   - `public/brand/rhino-stroke.svg` (strokes only, `currentColor`, for animation)
   - `public/brand/arrow-stroke.svg`
   - `public/brand/logo.svg` (rhino + arrow + wordmark, gold gradient fill, for header, footer, OG image)
   - `public/brand/wordmark.svg`
   - `public/favicon.svg` + `app/icon.png` (rhino head only, gold on `#060607`) + `apple-icon.png`
6. Quick fallback if no designer time: `potrace` traces the PNG into filled outlines. Good enough for the static header logo, but **not** for the draw-on animation. In that case the preloader uses a mask-reveal (wipe) instead of DrawSVG until hand-made stroke paths exist.

## 2. Photography (AI-generated, then graded)

Generate with Midjourney, Flux, Imagen or Ideogram. Generate 4 variations each, pick the best, upscale, and export AVIF (quality 55) and WebP fallback. Keep all people looking like **Northeast Indians** (Assamese, Bengali, tribal communities of the Northeast), with natural, dignified expressions, not stock-photo grins.

Universal style suffix (append to every prompt):
> cinematic photograph, dark moody low-key lighting, deep green-black shadows, warm golden highlights, soft mist, shallow depth of field, shot on 35mm, subtle film grain, premium editorial, no text, no logos

| ID | Use | Prompt | Size |
|---|---|---|---|
| H1 | Home hero background | Layered rolling hills of Assam and Meghalaya at blue hour just after sunset, terraced tea garden ridges in the foreground, thick mist lying in the valleys, a faint warm light glowing from a distant valley village, vast dark sky with a few stars, wide panoramic composition with empty space on the left third for headline text | 2880×1620 (and a 1080×1920 mobile crop) |
| H1-mist | Mist layers | Pure white volumetric fog wisps on a pure black background, horizontal, soft edges (generate 3 variations; convert black to alpha) | 3000×1000 |
| L1 | Home loan card | A young Assamese couple standing in front of their newly built two-storey house at dusk, warm lights on inside, seen from behind and slightly side, hopeful mood | 1200×1600 |
| L2 | Loan against property | Close-up of hands holding an old property document and keys on a wooden table, lit by a warm lamp at night, traditional Assamese gamosa cloth in soft focus | 1200×1600 |
| L3 | Business loan | A shop owner in a small well-stocked general store in an Assam town at evening, warm tungsten light, confident calm expression, looking at the shelves | 1200×1600 |
| L4 | Personal loan | A young Northeast Indian woman reading a letter at a window at night, soft golden light on her face, calm relief | 1200×1600 |
| L5 | Car loan | A new car parked on a misty hill road in Meghalaya at blue hour, headlights on, family silhouettes beside it | 1200×1600 |
| L6 | Vehicle refinance | (supplied: `loan-refinance`) | 1024×1536 |
| L7 | Education loan | (supplied: `loan-education`) A student holding an admission letter at a lamp-lit desk, a parent's hand on her shoulder | 1024×1536 |
| L8 | Construction equipment loan | (supplied: `loan-construction`) A contractor in a hard hat beside a lit excavator, misty hills behind | 1024×1536 |
| L11 | Balance Transfer / Takeover | (supplied: `loan-transfer`) Paper boats | 1024×1536 |
| L9 | Existing loan: Home Loan Takeover | (supplied: `loan-takeover-home`) A couple on a sofa going over loan papers with a calculator | 1024×1536 |
| L10 | Existing loan: LAP Takeover | (supplied: `loan-takeover-lap`) A man with a file standing outside his lit two-storey house at dusk | 1024×1536 |
| A1 | About page split hero | A loan advisor in a crisp shirt sitting across a table from an elderly couple in a warm, modest home, explaining papers, golden lamp light, trust and respect | 1600×2000 |
| C1 | Contact page | Night street view of a small office front in an Assam town, warm interior light spilling onto a wet road, a few scooters parked | 1600×1200 |
| S1 | City page Silchar | Silchar town in the Barak Valley at blue hour from a rooftop, hills on the horizon, mist, warm town lights | 2400×1350 |
| S2 | City page Guwahati | The Brahmaputra river at Guwahati at blue hour, city lights along the bank, hills behind, mist on the water | 2400×1350 |

Every loan card photo goes in `public/images/raw/` and through `pnpm images` (brightness 1.18, saturation 0.95, gamma lift 1.1; 800 and 1024 widths; each file under 160 KB).

**Grading** (apply to all photos for consistency, in Lightroom or with a single LUT):
- Shadows pushed toward `#0A1412` (Night Tea)
- Highlights warmed slightly toward `#F4E8C8`
- Saturation −15, clarity +5, vignette −20
- Make sure the left third of H1 is dark enough for white text (≥ 7:1 contrast behind the headline)

> ⚠️ Generated images are illustrations. Don't present AI people as real customers, testimonials or team members. Real team photos go on the About page only when the client provides them.

## 3. Textures & generated graphics (build in code, not images)

- **Grain:** inline SVG `feTurbulence` (baseFrequency 0.8, numOctaves 3), 200×200 tile, fixed full-screen, opacity 0.04, `mix-blend-mode: overlay`, `pointer-events: none`.
- **Beam:** CSS. A 2px core div with a gold gradient (transparent → `--gold-100` → transparent vertical), a 40px wide blurred copy (blur 24px, opacity 0.35), and a radial bloom at the base and top.
- **Halftone hills & dotted NE map:** canvas, generated from data:
  - NE map: get a simplified GeoJSON of the 8 Northeast states (Natural Earth or datameet India maps, check the licence), rasterise it to a dot grid at build time with a Node script (`scripts/build-ne-dots.ts`), and output `ne-dots.json` (array of x,y). The canvas draws from the JSON. City coordinates go in `site.ts`.
  - Hills: procedural (sine + simplex noise), no image.
- **Glass status cards:** HTML/CSS, not images.
- **Phone mockup** in the bento: a CSS/SVG device frame with real HTML inside (the tracking-page timeline component), not a screenshot.

## 4. Icons

- Lucide React at `strokeWidth={1.5}` for UI.
- Custom line icons (1.5px stroke, round caps, 24 and 48 sizes) for: home loan (house with an up-arrow chimney), LAP (house with key), business (shopfront), personal (person with heart), car, takeover (two curved arrows), education (graduation cap), construction equipment (excavator), doorstep (map pin with footsteps), documents (stacked papers with check), lock, phone. Draw these in Figma in the rhino's line style and export to `src/components/brand/icons/`.

## 5. Fonts

Via `next/font/google`:
- Instrument Serif: 400 regular + italic
- Manrope: 400, 500, 600
- Geist Mono: 400, 500

Preload only Instrument Serif and Manrope (Geist Mono is small and can load normally).

## 6. OG image

`opengraph-image.tsx` (1200×630): `#060607` background, grain, rhino line art in gold at right (40% height), and on the left the page title in Instrument Serif with an italic gold word, plus "NORTHEAST MAGNATE" in Geist Mono at the bottom left.

## 7. Asset checklist before build phase 2

- [ ] Rhino stroke SVG (hand-made strokes) or mask fallback
- [ ] logo.svg, wordmark.svg, favicon set
- [ ] H1 hero (desktop + mobile) + 3 mist layers
- [ ] L1–L6 loan images
- [ ] A1, C1, S1, S2
- [ ] ne-dots.json generated

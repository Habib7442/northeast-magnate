/**
 * Builds the site's default Open Graph / Twitter image from public/images/raw/og-image.png.
 * The source (1536×1024) keeps everything important in its middle band, so it's
 * scaled to cover 1200×630 (→ 1200×800) and the centre 630px kept: full width, no
 * text cut off. Written as app/opengraph-image.png and app/twitter-image.png, each
 * under 300 KB (palette PNG; quality steps down only if a file is too large).
 *
 *   pnpm og
 */
import { stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const SOURCE = path.join(ROOT, "public/images/raw/og-image.png");
const TARGETS = ["src/app/opengraph-image.png", "src/app/twitter-image.png"];
const MAX_BYTES = 300 * 1024;

async function encode(quality: number): Promise<Buffer> {
  return sharp(SOURCE, { failOn: "error" })
    .resize({ width: 1200, height: 630, fit: "cover", position: "centre" })
    .png({ palette: true, quality, colours: 256, dither: 1, effort: 10, compressionLevel: 9 })
    .toBuffer();
}

async function main(): Promise<void> {
  await stat(SOURCE);
  let quality = 100;
  let png = await encode(quality);
  while (png.byteLength > MAX_BYTES && quality > 50) {
    quality -= 10;
    png = await encode(quality);
  }
  if (png.byteLength > MAX_BYTES) throw new Error(`OG image is ${png.byteLength} bytes, over ${MAX_BYTES}`);
  for (const target of TARGETS) await writeFile(path.join(ROOT, target), png);
  console.log(`og-image.png → 1200×630, ${Math.round(png.byteLength / 1024)} KB (palette quality ${quality}) → ${TARGETS.join(", ")}`);
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

/**
 * Converts source images in public/images/raw/ to WebP + AVIF in public/images/.
 * Transparency is kept where the source has it. Never upscales.
 * Colour grades are baked in here, so pages never need a live CSS filter.
 *
 *   pnpm images                 every source
 *   pnpm images loan- hero-     only sources whose name starts with one of these
 */
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const RAW_DIR = path.join(ROOT, "public/images/raw");
const OUT_DIR = path.join(ROOT, "public/images");
const SOURCE_EXT = new Set([".png", ".webp", ".jpg", ".jpeg"]);
/** Sources handled by their own script (og-image → `pnpm og`). */
const SKIP = new Set(["og-image"]);
const MAX_WIDTH = 2880;

type Matrix3 = [[number, number, number], [number, number, number], [number, number, number]];
type Grade = {
  /** CSS-style saturate() matrix. */
  saturate?: number;
  /** CSS-style sepia() matrix. */
  sepia?: number;
  /** sharp modulate({ saturation }) — applied first, in its own pass. */
  modulateSaturation?: number;
  /** sharp modulate({ brightness }), in the same pass. */
  modulateBrightness?: number;
  /** Gamma lift for the shadows and midtones (1.1 = light). Applied in the same pass. */
  gammaLift?: number;
  /** Luminance-preserving tint toward a colour: amount 0–1 of the mix. */
  tint?: { color: string; amount: number };
};

/** Champagne gold from the logo. */
const CHAMPAGNE = "#E4CD96";

/** Loan-type card photos: brighter, with a light shadow lift; close to their own warm colour. */
const LOAN_GRADE: Grade = { modulateBrightness: 1.18, modulateSaturation: 0.95, gammaLift: 1.1 };

/** Per-image grades. Matrix steps (saturate, sepia, tint) apply in that order. */
const GRADES: Record<string, Grade> = {
  // Pulls the olive tone of the hills toward champagne gold.
  "hero-hills": { saturate: 0.85, sepia: 0.1 },
  // Hero family photo: gently desaturated and warmed toward the logo's champagne gold.
  "hero-family": { modulateSaturation: 0.85, tint: { color: CHAMPAGNE, amount: 0.08 } },
  "hero-family-mobile": { modulateSaturation: 0.85, tint: { color: CHAMPAGNE, amount: 0.08 } },
  "loan-home": LOAN_GRADE,
  "loan-property": LOAN_GRADE,
  "loan-business": LOAN_GRADE,
  "loan-personal": LOAN_GRADE,
  "loan-car": LOAN_GRADE,
  "loan-refinance": LOAN_GRADE,
  "loan-education": LOAN_GRADE,
  "loan-construction": LOAN_GRADE,
  "loan-takeover-home": LOAN_GRADE,
  "loan-takeover-lap": LOAN_GRADE,
  "loan-transfer": LOAN_GRADE,
  // How it works: advisor photo, gently desaturated.
  "how-advisor": { modulateSaturation: 0.85 },
  // About hero and Contact hero cards: same gentle desaturation.
  "about-advisor": { modulateSaturation: 0.85 },
  "contact-office": { modulateSaturation: 0.85 },
};

/** Encoder quality overrides (default webp 82 / avif 55). The hero photo keeps more detail. */
const QUALITY: Record<string, { webp: number; avif: number }> = {
  "hero-family": { webp: 90, avif: 68 },
  "hero-family-mobile": { webp: 90, avif: 68 },
};

/**
 * Images that ship at fixed widths for a srcset, written as `name-<width>.{webp,avif}`.
 * A width above the source's own width is clamped to the source (never upscaled),
 * and the file is named by the width it really has.
 */
const SIZED: Record<string, readonly number[]> = {
  "loan-home": [800, 1024],
  "loan-property": [800, 1024],
  "loan-business": [800, 1024],
  "loan-personal": [800, 1024],
  "loan-car": [800, 1024],
  "loan-refinance": [800, 1024],
  "loan-education": [800, 1024],
  "loan-construction": [800, 1024],
  "loan-takeover-home": [800, 1024],
  "loan-takeover-lap": [800, 1024],
  "loan-transfer": [800, 1024],
  // 4:5 hero cards (max ~560px wide, so 1024 covers 2x screens). Keep each file under 180 KB.
  "about-advisor": [640, 1024],
  "contact-office": [640, 1024],
};

/** CSS saturate() matrix (Filter Effects spec). */
function saturateMatrix(s: number): Matrix3 {
  return [
    [0.213 + 0.787 * s, 0.715 - 0.715 * s, 0.072 - 0.072 * s],
    [0.213 - 0.213 * s, 0.715 + 0.285 * s, 0.072 - 0.072 * s],
    [0.213 - 0.213 * s, 0.715 - 0.715 * s, 0.072 + 0.928 * s],
  ];
}

/** CSS sepia() matrix (Filter Effects spec). */
function sepiaMatrix(a: number): Matrix3 {
  const k = 1 - a;
  return [
    [0.393 + 0.607 * k, 0.769 - 0.769 * k, 0.189 - 0.189 * k],
    [0.349 - 0.349 * k, 0.686 + 0.314 * k, 0.168 - 0.168 * k],
    [0.272 - 0.272 * k, 0.534 - 0.534 * k, 0.131 + 0.869 * k],
  ];
}

/**
 * Mixes each pixel toward (its luminance × the tint colour), keeping luminance:
 * M = (1 − a)·I + a·(ĉ ⊗ lum), where ĉ = colour / lum(colour).
 */
function tintMatrix(hex: string, amount: number): Matrix3 {
  const n = Number.parseInt(hex.replace("#", ""), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255] as const;
  const lum = [0.2126, 0.7152, 0.0722] as const;
  const cl = lum[0] * c[0] + lum[1] * c[1] + lum[2] * c[2];
  const row = (i: 0 | 1 | 2): [number, number, number] => {
    const k = c[i] / cl;
    return [0, 1, 2].map((j) => (i === j ? 1 - amount : 0) + amount * k * lum[j as 0 | 1 | 2]) as [number, number, number];
  };
  return [row(0), row(1), row(2)];
}

const IDENTITY: Matrix3 = [
  [1, 0, 0],
  [0, 1, 0],
  [0, 0, 1],
];

function multiply(a: Matrix3, b: Matrix3): Matrix3 {
  const row = (i: 0 | 1 | 2): [number, number, number] => [
    a[i][0] * b[0][0] + a[i][1] * b[1][0] + a[i][2] * b[2][0],
    a[i][0] * b[0][1] + a[i][1] * b[1][1] + a[i][2] * b[2][1],
    a[i][0] * b[0][2] + a[i][1] * b[1][2] + a[i][2] * b[2][2],
  ];
  return [row(0), row(1), row(2)];
}

/** saturate, then sepia, then tint: M = Tint × Sepia × Saturate. */
function gradeMatrix(grade: Grade): Matrix3 | null {
  if (grade.saturate === undefined && grade.sepia === undefined && grade.tint === undefined) return null;
  const tint = grade.tint ? tintMatrix(grade.tint.color, grade.tint.amount) : IDENTITY;
  return multiply(tint, multiply(sepiaMatrix(grade.sepia ?? 0), saturateMatrix(grade.saturate ?? 1)));
}

async function main(): Promise<void> {
  await mkdir(OUT_DIR, { recursive: true });
  const only = process.argv.slice(2);
  const files = (await readdir(RAW_DIR)).filter(
    (f) =>
      SOURCE_EXT.has(path.extname(f).toLowerCase()) &&
      !SKIP.has(path.parse(f).name) &&
      (only.length === 0 || only.some((prefix) => f.startsWith(prefix))),
  );

  // If both name.png and name.webp exist, prefer the PNG (lossless source).
  const byName = new Map<string, string>();
  for (const file of files.sort((a, b) => Number(path.extname(b) === ".png") - Number(path.extname(a) === ".png"))) {
    const name = path.parse(file).name;
    if (!byName.has(name)) byName.set(name, file);
  }

  if (byName.size === 0) {
    console.log(`No source images in ${path.relative(ROOT, RAW_DIR)}`);
    return;
  }

  for (const [name, file] of byName) {
    const meta = await sharp(path.join(RAW_DIR, file)).metadata();
    const grade = GRADES[name] ?? {};
    const sourceWidth = meta.width ?? MAX_WIDTH;
    const sized = SIZED[name];
    const targets = sized
      ? [...new Set(sized.map((w) => Math.min(w, sourceWidth)))].map((w) => ({ width: w, out: `${name}-${w}` }))
      : [{ width: Math.min(sourceWidth, MAX_WIDTH), out: name }];
    const modulates =
      grade.modulateSaturation !== undefined || grade.modulateBrightness !== undefined || grade.gammaLift !== undefined;
    const graded = gradeMatrix(grade) !== null || modulates;
    const kb = (bytes: number) => `${Math.round(bytes / 1024)} KB`;

    for (const target of targets) {
      // sharp runs operations in a fixed internal order, so modulate gets its own
      // lossless pass to make sure it happens before the matrix grade.
      let pipeline = sharp(path.join(RAW_DIR, file), { failOn: "error" }).resize({ width: target.width, withoutEnlargement: true });
      if (modulates) {
        pipeline = pipeline.modulate({ brightness: grade.modulateBrightness ?? 1, saturation: grade.modulateSaturation ?? 1 });
        // gamma(1, x) only brightens; gamma(x) alone would darken first and cancel out.
        if (grade.gammaLift !== undefined) pipeline = pipeline.gamma(1, grade.gammaLift);
        const modulated = await pipeline.png().toBuffer();
        pipeline = sharp(modulated);
      }

      const matrix = gradeMatrix(grade);
      if (matrix) pipeline = pipeline.recomb(matrix); // RGB only; alpha is untouched

      const q = QUALITY[name] ?? { webp: 82, avif: 55 };
      const webp = await pipeline.clone().webp({ quality: q.webp, alphaQuality: 90, effort: 6 }).toFile(path.join(OUT_DIR, `${target.out}.webp`));
      const avif = await pipeline.clone().avif({ quality: q.avif, effort: 6 }).toFile(path.join(OUT_DIR, `${target.out}.avif`));

      console.log(
        `${file} (${meta.width}×${meta.height}${meta.hasAlpha ? ", alpha" : ""}${graded ? ", graded" : ""}) → ${target.out}.webp ${kb(webp.size)}, ${target.out}.avif ${kb(avif.size)}`,
      );
    }
  }
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});

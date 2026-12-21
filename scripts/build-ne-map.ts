/**
 * Builds the dotted Northeast India map for the "Why us" bento (card A), once,
 * at build time. Nothing here runs in the browser.
 *
 *   pnpm map
 *
 * Source: Natural Earth 1:50m Admin 1 – States, Provinces (v5),
 *   https://www.naturalearthdata.com/  (GitHub mirror: nvkelso/natural-earth-vector)
 *   Licence: public domain ("No permission is needed to use Natural Earth").
 *   Boundaries are Natural Earth's own generalised lines; the dots only suggest
 *   the region's shape and are not an official map.
 *
 * Steps: take the 8 Northeast states from the GeoJSON (cached, filtered, in
 * scripts/data/ne-states.geojson after the first run), project them
 * (equirectangular, x scaled by cos of the mid latitude), sample a square grid,
 * keep the points inside any state, and write:
 *   public/images/ne-dots.svg        dots (≈2.2px as shown), gold at 38% opacity
 *   src/content/ne-map.json          viewBox + projection, to place city markers
 */
import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_URL =
  "https://raw.githubusercontent.com/nvkelso/natural-earth-vector/master/geojson/ne_50m_admin_1_states_provinces.geojson";
const CACHE = path.join(ROOT, "scripts/data/ne-states.geojson");
const SVG_OUT = path.join(ROOT, "public/images/ne-dots.svg");
const JSON_OUT = path.join(ROOT, "src/content/ne-map.json");

const STATES = [
  "Arunachal Pradesh",
  "Assam",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Sikkim",
  "Tripura",
];

/** Output width in SVG units; height follows the region's shape. */
const WIDTH = 600;
/** Grid spacing between dot centres, in SVG units. */
const SPACING = 6.5;
/** 1.3 units ≈ 2.2px dots at the ~500px the map is shown at on desktop. */
const DOT_RADIUS = 1.3;
const GOLD = "#E4CD96";

type Ring = [number, number][];
type Polygon = Ring[];
type Geometry =
  | { type: "Polygon"; coordinates: Polygon }
  | { type: "MultiPolygon"; coordinates: Polygon[] };
type Feature = {
  type: "Feature";
  properties: Record<string, unknown>;
  geometry: Geometry;
};
type Collection = { type: "FeatureCollection"; features: Feature[] };

async function loadStates(): Promise<Collection> {
  if (existsSync(CACHE)) {
    return JSON.parse(await readFile(CACHE, "utf8")) as Collection;
  }
  console.log(`Downloading ${SOURCE_URL}`);
  const res = await fetch(SOURCE_URL);
  if (!res.ok) throw new Error(`Download failed: ${res.status}`);
  const all = (await res.json()) as Collection;
  const features = all.features
    .filter(
      (f) =>
        f.properties.adm0_a3 === "IND" &&
        STATES.includes(String(f.properties.name)),
    )
    .map((f) => ({
      type: "Feature" as const,
      properties: { name: f.properties.name },
      geometry: f.geometry,
    }));
  const found = features.map((f) => String(f.properties.name));
  const missing = STATES.filter((s) => !found.includes(s));
  if (missing.length)
    throw new Error(`States missing from source: ${missing.join(", ")}`);
  const subset: Collection = { type: "FeatureCollection", features };
  await mkdir(path.dirname(CACHE), { recursive: true });
  await writeFile(CACHE, JSON.stringify(subset));
  return subset;
}

function polygonsOf(g: Geometry): Polygon[] {
  return g.type === "Polygon" ? [g.coordinates] : g.coordinates;
}

/** Even-odd ray casting; holes (inner rings) are handled by the parity. */
function insidePolygon(x: number, y: number, polygon: Polygon): boolean {
  let inside = false;
  for (const ring of polygon) {
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i];
      const [xj, yj] = ring[j];
      if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi)
        inside = !inside;
    }
  }
  return inside;
}

async function main() {
  const states = await loadStates();
  const polygons = states.features.flatMap((f) => polygonsOf(f.geometry));

  let lonMin = Infinity;
  let lonMax = -Infinity;
  let latMin = Infinity;
  let latMax = -Infinity;
  for (const polygon of polygons) {
    for (const [lon, lat] of polygon[0]) {
      lonMin = Math.min(lonMin, lon);
      lonMax = Math.max(lonMax, lon);
      latMin = Math.min(latMin, lat);
      latMax = Math.max(latMax, lat);
    }
  }

  const cosLat = Math.cos((((latMin + latMax) / 2) * Math.PI) / 180);
  const scale = WIDTH / ((lonMax - lonMin) * cosLat); // SVG units per degree of latitude
  const height = Math.round((latMax - latMin) * scale);
  const toLonLat = (x: number, y: number): [number, number] => [
    lonMin + x / (scale * cosLat),
    latMax - y / scale,
  ];

  const dots: string[] = [];
  for (let y = SPACING / 2; y < height; y += SPACING) {
    for (let x = SPACING / 2; x < WIDTH; x += SPACING) {
      const [lon, lat] = toLonLat(x, y);
      if (polygons.some((p) => insidePolygon(lon, lat, p))) {
        dots.push(
          `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${DOT_RADIUS}"/>`,
        );
      }
    }
  }

  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${WIDTH} ${height}" width="${WIDTH}" height="${height}">` +
    `<g fill="${GOLD}" fill-opacity="0.38">${dots.join("")}</g></svg>\n`;
  await writeFile(SVG_OUT, svg);

  const projection = {
    width: WIDTH,
    height,
    lonMin: Number(lonMin.toFixed(5)),
    latMax: Number(latMax.toFixed(5)),
    cosLat: Number(cosLat.toFixed(6)),
    scale: Number(scale.toFixed(5)),
  };
  await writeFile(JSON_OUT, `${JSON.stringify(projection, null, 2)}\n`);

  console.log(
    `ne-dots.svg: ${dots.length} dots, ${WIDTH}×${height}, ${(svg.length / 1024).toFixed(1)} KB; ne-map.json written`,
  );
}

await main();

/**
 * The site's default share image (app/opengraph-image.png, built by `pnpm og`).
 * Next.js only inherits it on pages that don't set their own `openGraph`; a page
 * that does must list it in `openGraph.images`, or it ends up with no image.
 */
export const defaultOgImage = {
  url: "/opengraph-image.png",
  width: 1200,
  height: 630,
  alt: "Northeast Magnate: Loans that move your life upward",
} as const;

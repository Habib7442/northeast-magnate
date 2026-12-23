import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  async redirects() {
    return [
      // Balance Transfer was replaced by the existing-loan (takeover) page.
      { source: "/loans/balance-transfer", destination: "/loans/existing-loan", statusCode: 301 },
    ];
  },
  partialPrefetching: true,
  images: {
    // Serve AVIF where supported, WebP otherwise (sources from scripts/optimize-images.ts).
    formats: ["image/avif", "image/webp"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

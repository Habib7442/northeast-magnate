import type { ReactNode } from "react";

export type CardPhoto = {
  /** AVIF and WebP srcset strings (or single URLs) from `pnpm images`. */
  avif: string;
  webp: string;
  /** Fallback src (WebP). */
  src: string;
  width: number;
  height: number;
  /** CSS object-position. Default "center". */
  position?: string;
};

/** Card width: full width on phones, up to 560px on tablets; capped on desktop so the 4:5 card fits the hero. */
const SIZES = "(min-width: 1024px) min(40vw, 520px), (min-width: 768px) 560px, 92vw";

/**
 * A hero photo in a 4:5 card (radius 24px, gold hairline, bottom gradient), the
 * same frame as the loan page hero card. `children` sit near the bottom (a glass
 * chip). The photo is the page's LCP: eager, high priority, never animated.
 */
export function PhotoCard({
  photo,
  alt,
  children,
}: {
  photo: CardPhoto;
  alt: string;
  children?: ReactNode;
}) {
  return (
    <div className="relative isolate aspect-[4/5] w-full overflow-hidden rounded-[24px] border border-gold-line md:max-w-[560px] lg:ml-auto lg:max-w-[min(100%,calc(64svh*0.8))]">
      <picture>
        <source type="image/avif" srcSet={photo.avif} sizes={SIZES} />
        <img
          src={photo.src}
          srcSet={photo.webp}
          sizes={SIZES}
          alt={alt}
          width={photo.width}
          height={photo.height}
          fetchPriority="high"
          decoding="async"
          style={{ objectPosition: photo.position ?? "center" }}
          className="absolute inset-0 -z-10 size-full object-cover"
        />
      </picture>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(6,6,7,0)_50%,rgba(6,6,7,0.85)_100%)]"
      />
      {children && <div className="absolute inset-x-4 bottom-4 flex justify-center sm:inset-x-6 sm:bottom-6">{children}</div>}
    </div>
  );
}

/** srcset for a photo exported at fixed widths (`name-<width>.<ext>`). */
export function sizedPhoto(
  name: string,
  widths: readonly number[],
  size: { width: number; height: number },
  position?: string,
): CardPhoto {
  const set = (ext: string) => widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(", ");
  const largest = widths[widths.length - 1];
  return {
    avif: set("avif"),
    webp: set("webp"),
    src: `/images/${name}-${largest}.webp`,
    ...size,
    position,
  };
}

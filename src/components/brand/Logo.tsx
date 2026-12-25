import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";
import mark from "../../../public/brand/mark-sm.png";

const SIZES = {
  /** Header: stacked, mark above the wordmark. Mark 32px / wordmark 9.5px on phones;
   *  38px / 11px from lg. The negative margin cancels the letter-spacing after the
   *  last letter, so the word is truly centred under the mark. */
  header: {
    layout: "flex-col gap-1",
    mark: "h-8 lg:h-[38px]",
    word: "-mr-[0.22em] text-[9.5px] tracking-[0.22em] text-gold-300 lg:text-[11px]",
    sizes: "(min-width: 1024px) 35px, 30px",
  },
  /** 404 page: side by side, mark 36px / wordmark 16px on phones; 44px / clamp(18px, 1.4vw, 22px) from lg. */
  inline: {
    layout: "gap-2.5 lg:gap-3",
    mark: "h-9 lg:h-11",
    word: "text-gold-grad text-[16px] tracking-[0.12em] lg:text-[clamp(18px,1.4vw,22px)]",
    sizes: "(min-width: 1024px) 41px, 34px",
  },
  /** Footer: side by side, mark 56px, wordmark 22px. */
  footer: {
    layout: "gap-3.5",
    mark: "h-14",
    word: "text-gold-grad text-[22px] tracking-[0.12em]",
    sizes: "52px",
  },
} as const;

/**
 * The rhino mark and the italic gold wordmark: stacked in the header, side by side
 * in the footer and on the 404 page. The mark is cropped from docs/assets/logo-source.png until the
 * client's vector file (or our hand-traced SVG) is ready (ASSETS.md §1).
 */
export function Logo({
  className,
  showTagline = false,
  size = "header",
}: {
  className?: string;
  showTagline?: boolean;
  size?: keyof typeof SIZES;
}) {
  const s = SIZES[size];
  return (
    <Link
      href="/"
      aria-label={`${brand.name}, home`}
      className={cn("group inline-flex shrink-0 items-center", s.layout, className)}
    >
      <Image
        src={mark}
        alt=""
        priority={size !== "footer"}
        sizes={s.sizes}
        className={cn(
          "w-auto transition-transform duration-[450ms] ease-glide group-hover:-translate-y-0.5",
          s.mark,
        )}
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-sans font-semibold whitespace-nowrap italic uppercase",
            s.word,
          )}
        >
          {brand.name}
        </span>
        {showTagline && <span className="label mt-2 text-[0.65rem] text-text-lo">{brand.tagline}</span>}
      </span>
    </Link>
  );
}

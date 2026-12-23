import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";
import mark from "../../../public/brand/mark-sm.png";

const SIZES = {
  /** Header: mark 36px / wordmark 16px on phones; 44px / clamp(18px, 1.4vw, 22px) from lg. */
  header: {
    mark: "h-9 lg:h-11",
    word: "text-[16px] lg:text-[clamp(18px,1.4vw,22px)]",
    gap: "gap-2.5 lg:gap-3",
  },
  /** Footer: mark 56px, wordmark 22px. */
  footer: { mark: "h-14", word: "text-[22px]", gap: "gap-3.5" },
} as const;

/**
 * Header/footer logo: the rhino mark and the italic gold wordmark (letter-spacing
 * 0.12em). The mark is cropped from docs/assets/logo-source.png until the
 * client's vector file (or our hand-traced SVG) is ready (ASSETS.md §1).
 * `wordClassName` lets the header hide the wordmark where space is tight.
 */
export function Logo({
  className,
  wordClassName,
  showTagline = false,
  size = "header",
}: {
  className?: string;
  wordClassName?: string;
  showTagline?: boolean;
  size?: keyof typeof SIZES;
}) {
  const s = SIZES[size];
  return (
    <Link
      href="/"
      aria-label={`${brand.name}, home`}
      className={cn("group inline-flex shrink-0 items-center", s.gap, className)}
    >
      <Image
        src={mark}
        alt=""
        priority={size === "header"}
        sizes={size === "footer" ? "52px" : "(min-width: 1024px) 41px, 34px"}
        className={cn(
          "w-auto transition-transform duration-[450ms] ease-glide group-hover:-translate-y-0.5",
          s.mark,
        )}
      />
      <span className={cn("flex flex-col leading-none", wordClassName)}>
        <span
          className={cn(
            "text-gold-grad font-sans font-semibold tracking-[0.12em] whitespace-nowrap italic uppercase",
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

import Image from "next/image";
import Link from "next/link";
import { brand } from "@/content/site";
import { cn } from "@/lib/cn";
import mark from "../../../public/brand/mark-sm.png";

/**
 * Header/footer logo. The mark is cropped from docs/assets/logo-source.png until
 * the client's vector file (or our hand-traced SVG) is ready — see ASSETS.md §1.
 */
export function Logo({ className, showTagline = false }: { className?: string; showTagline?: boolean }) {
  return (
    <Link href="/" aria-label={`${brand.name}, home`} className={cn("group inline-flex items-center gap-3", className)}>
      <Image src={mark} alt="" priority className="h-9 w-auto transition-transform duration-[450ms] ease-glide group-hover:-translate-y-0.5" />
      <span className="flex flex-col leading-none">
        <span className="text-gold-grad font-sans text-[0.8rem] font-semibold tracking-[0.14em] italic uppercase">
          {brand.name}
        </span>
        {showTagline && <span className="label mt-1.5 text-[0.6rem] text-text-lo">{brand.tagline}</span>}
      </span>
    </Link>
  );
}

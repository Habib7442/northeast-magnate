import Link from "next/link";
import type { ComponentType } from "react";
import {
  ArrowLeftRight,
  Briefcase,
  Building2,
  Car,
  CarTaxiFront,
  CirclePlus,
  Construction,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  House,
  Landmark,
  LandPlot,
  Percent,
  School,
  Stethoscope,
  Store,
  TrendingDown,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import {
  loanPageCopy as copy,
  type LoanPage,
  type LoanProfile,
  type ProfileIcon,
} from "@/content/site";
import { LoanIcon } from "@/components/brand/loan-icons";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

type IconProps = { size: number; strokeWidth: number; "aria-hidden": true };

/** Our own excavator (Lucide has none), drawn in the same line style. */
function Excavator({ size, strokeWidth }: IconProps) {
  return <LoanIcon name="excavator" size={size} strokeWidth={strokeWidth} />;
}

export const PROFILE_ICONS: Record<ProfileIcon, ComponentType<IconProps>> = {
  briefcase: Briefcase,
  store: Store,
  land: LandPlot,
  globe: Globe,
  building: Building2,
  house: House,
  factory: Factory,
  stethoscope: Stethoscope,
  truck: Truck,
  landmark: Landmark,
  heart: HeartPulse,
  users: Users,
  car: Car,
  taxi: CarTaxiFront,
  "trending-down": TrendingDown,
  wallet: Wallet,
  plus: CirclePlus,
  graduation: GraduationCap,
  excavator: Excavator,
  construction: Construction,
  percent: Percent,
  arrows: ArrowLeftRight,
  school: School,
};

/**
 * Loan page: who it's for. Four small cards (2 × 2 on phones, a row of 4 from lg),
 * and an optional line pointing to a related loan.
 */
export function LoanProfiles({
  profiles,
  crossLink,
}: {
  profiles: readonly LoanProfile[];
  crossLink?: LoanPage["crossLink"];
}) {
  const { title } = copy.profiles;

  return (
    <section
      aria-labelledby="profiles-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{copy.profiles.label}</SectionLabel>
          <h2 id="profiles-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>
          </h2>
        </Reveal>

        <RevealStagger
          as="ul"
          className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 md:mt-12 lg:grid-cols-4 lg:gap-5"
          itemClassName="flex"
        >
          {profiles.map((p) => {
            const Icon = PROFILE_ICONS[p.icon];
            return (
              <div
                key={p.title}
                className="flex w-full flex-col rounded-[20px] border border-gold-line bg-ink-900 p-4 transition-colors duration-500 hover:border-gold-500/30 sm:p-6"
              >
                <span className="grid size-10 place-items-center rounded-full border border-gold-line text-gold-300 sm:size-11">
                  <Icon size={20} strokeWidth={1.25} aria-hidden />
                </span>
                <h3 className="mt-5 font-serif text-[1.125rem] leading-[1.15] tracking-[-0.01em] text-text-hi sm:mt-6 sm:text-[1.375rem]">
                  {p.title}
                </h3>
                <p className="mt-2 text-[13px] leading-[1.5] text-text-md sm:mt-3 sm:text-[15px]">
                  {p.line}
                </p>
              </div>
            );
          })}
        </RevealStagger>

        {crossLink && (
          <Reveal>
            <p className="mt-6 text-[15px] text-text-md md:mt-8">
              {crossLink.text}{" "}
              <Link
                href={crossLink.link.href}
                className="link-underline inline-flex items-center gap-1.5 font-medium text-gold-100"
              >
                {crossLink.link.label} <span aria-hidden>→</span>
              </Link>
            </p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { whyUs } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/cn";
import {
  Checklist,
  LenderChips,
  PhoneTimeline,
  PrivacySeal,
} from "./BentoParts";
import { CoverageMap } from "./CoverageMap";

/**
 * One bento card. Hover (pointer devices, CSS only): border to gold 35% and a soft
 * radial glow at the top (opacity transition).
 */
export function Card({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <article
      className={cn(
        "group relative isolate overflow-hidden rounded-[24px] border border-gold-line bg-ink-900 p-7 transition-colors duration-500 hover:border-gold-500/35",
        "before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:-z-10 before:h-48 before:bg-[radial-gradient(60%_100%_at_50%_0%,rgba(228,205,150,0.12),transparent_70%)] before:opacity-0 before:transition-opacity before:duration-500 hover:before:opacity-100",
        className,
      )}
    >
      {children}
    </article>
  );
}

function CardText({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h3 className="display-s text-text-hi">{title}</h3>
      <p className="mt-2.5 text-text-md">{children}</p>
    </>
  );
}

/**
 * Home section 05: Why us, a bento grid.
 * Desktop (12 columns): A map (7 × 2 rows) beside B lenders and C paperwork (5 each),
 * then D phone (7) and E privacy (5). Phones: one column, A, D, B, C, E (the DOM
 * order, so reading and tab order match).
 */
export function WhyUs() {
  const { title, doorstep, lenders, paperwork, tracking, privacy } = whyUs;

  return (
    <section
      id="why-us"
      aria-labelledby="why-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{whyUs.label}</SectionLabel>
          <h2 id="why-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>{" "}
            {title.after}
          </h2>
        </Reveal>

        <Reveal className="mt-12 grid gap-5 md:mt-14 md:grid-cols-12">
          {/* A: doorstep map */}
          {/* Phones / tablets: text, map, legend. From lg: a text column on the left
              (legend at its foot) and the map filling the right, about 85% of the
              card's height. */}
          <Card className="flex flex-col md:col-span-7 md:col-start-1 md:row-span-2 md:row-start-1 lg:min-h-[480px]">
            <div className="lg:relative lg:z-10 lg:max-w-[34%]">
              <CardText title={doorstep.title}>
                {doorstep.body.before}{" "}
                <Placeholder value={doorstep.body.placeholder} />
                {doorstep.body.after}
              </CardText>
            </div>
            <CoverageMap
              mapClassName="relative mt-6 h-[260px] md:h-[300px] lg:absolute lg:inset-y-[7.5%] lg:right-[3%] lg:left-[33%] lg:mt-0 lg:h-auto"
              legendClassName="mt-5 lg:absolute lg:bottom-7 lg:left-7 lg:mt-0"
            />
          </Card>

          {/* D: tracking on the phone */}
          <Card className="grid content-center items-center gap-8 md:col-span-7 md:col-start-1 md:row-start-3 lg:grid-cols-2">
            <div>
              <CardText title={tracking.title}>{tracking.body}</CardText>
            </div>
            <PhoneTimeline />
          </Card>

          {/* B: lenders */}
          <Card className="md:col-span-5 md:col-start-8 md:row-start-1">
            <CardText title={lenders.title}>{lenders.body}</CardText>
            <div className="mt-6">
              <LenderChips />
            </div>
          </Card>

          {/* C: paperwork */}
          <Card className="md:col-span-5 md:col-start-8 md:row-start-2">
            <CardText title={paperwork.title}>{paperwork.body}</CardText>
            <div className="mt-6">
              <Checklist />
            </div>
          </Card>

          {/* E: privacy */}
          <Card className="flex flex-col md:col-span-5 md:col-start-8 md:row-start-3">
            <div className="flex items-start justify-between gap-4 md:max-lg:flex-col-reverse md:max-lg:gap-4">
              <div>
                <CardText title={privacy.title}>{privacy.body}</CardText>
              </div>
              <span className="mt-1 shrink-0 rounded-full border border-gold-line bg-ink-950/50 px-3 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-gold-100 uppercase">
                {privacy.chip}
              </span>
            </div>
            {/* Seal above the points; from xl, side by side so the row stays about
                as tall as the phone card. */}
            <div className="my-auto flex flex-col items-center gap-5 pt-5 xl:flex-row xl:gap-6 xl:pt-4">
              <PrivacySeal />
              <ul className="space-y-2.5 self-stretch xl:self-auto">
                {privacy.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-3 text-[15px] text-text-hi"
                  >
                    <span className="grid size-5 shrink-0 place-items-center rounded-full border border-gold-300/60 text-gold-300">
                      <Check size={12} strokeWidth={2} aria-hidden />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        </Reveal>
      </div>
    </section>
  );
}

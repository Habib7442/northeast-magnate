import Image from "next/image";
import { howItWorks } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { HowSteps } from "./HowSteps";

/**
 * Home section 03: How it works.
 * Header (Reveal), then the advisor photo with a glass "loan progress" widget
 * (sample illustration) beside four numbered steps (HowSteps: staggered reveal,
 * circles fill, connecting line draws once). Below 1024px: photo on top
 * (capped at 520px on tablets), steps below.
 */
export function HowItWorks() {
  const { title, widget } = howItWorks;

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{howItWorks.label}</SectionLabel>
          <h2 id="how-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-12 md:mt-16 lg:grid-cols-[5fr_7fr] lg:items-center lg:gap-16">
          <Reveal>
            <figure className="md:max-lg:max-w-[520px]">
              <div className="relative isolate aspect-[4/5] overflow-hidden rounded-[24px] border border-gold-line">
                <Image
                  src="/images/how-advisor.webp"
                  alt={howItWorks.image.alt}
                  fill
                  sizes="(min-width: 1440px) 540px, (min-width: 1024px) 38vw, (min-width: 768px) 520px, 100vw"
                  className="-z-10 object-cover"
                />
                {/* Bottom: transparent → #060607 */}
                <div
                  aria-hidden
                  className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-[linear-gradient(to_bottom,rgba(6,6,7,0)_0%,#060607_100%)]"
                />

                {/* Glass widget (same style as the loan card widgets). */}
                <div className="absolute top-6 left-1/2 w-[88%] -translate-x-1/2 rounded-[20px] border border-gold-line bg-[rgba(16,16,19,0.72)] px-4 py-3.5 shadow-[inset_0_1px_0_rgba(251,245,228,0.07)] backdrop-blur-[10px] md:w-[78%]">
                  <p className="label text-[10px] tracking-[0.16em] text-text-md">
                    {widget.label}
                  </p>
                  <ol className="relative mt-3 grid grid-cols-4">
                    {/* Track between the first and last dot; gold up to the last done stage. */}
                    <span
                      aria-hidden
                      className="absolute top-[5px] right-[12.5%] left-[12.5%] h-px bg-[rgba(243,238,226,0.12)]"
                    />
                    <span
                      aria-hidden
                      className="absolute top-[5px] left-[12.5%] h-px bg-gold-300"
                      style={{
                        width: `${((widget.done - 1) / widget.stages.length) * 100}%`,
                      }}
                    />
                    {widget.stages.map((stage, i) => {
                      const done = i < widget.done;
                      const current = i === widget.done;
                      return (
                        <li
                          key={stage}
                          className="relative flex flex-col items-center gap-2"
                          aria-current={current ? "step" : undefined}
                        >
                          {done ? (
                            <span className="size-[11px] rounded-full bg-[image:var(--gold-grad)]" />
                          ) : (
                            <span
                              className={
                                current
                                  ? "size-[11px] animate-pulse rounded-full border border-gold-300 bg-ink-950 motion-reduce:animate-none"
                                  : "size-[11px] rounded-full border border-gold-line bg-ink-950"
                              }
                            />
                          )}
                          <span
                            className={
                              done || current
                                ? "text-[11px] text-text-hi"
                                : "text-[11px] text-text-lo"
                            }
                          >
                            {stage}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                  <p className="mt-3 text-[13px] text-text-md">
                    {widget.status}
                  </p>
                </div>
              </div>
              <figcaption className="mt-3 body-s text-text-lo">
                {howItWorks.caption}
              </figcaption>
            </figure>
          </Reveal>

          <HowSteps />
        </div>
      </div>
    </section>
  );
}

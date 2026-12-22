import { Fragment } from "react";
import { aboutPage } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Connector } from "./Connector";

/**
 * About: what a DSA does. Three glass-style cards (You → Northeast Magnate → The
 * bank) joined by thin gold arrows that draw once. The middle card has a gold
 * border and the rhino mark. Below 1024px: stacked, with vertical arrows.
 * No backdrop blur: the cards sit on a flat background.
 */
export function DsaDiagram() {
  const { dsa } = aboutPage;

  return (
    <section aria-labelledby="dsa-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{dsa.label}</SectionLabel>
          <h2 id="dsa-title" className="mt-6 max-w-[22ch] display-m text-text-hi">
            {dsa.title.before} <span className="accent">{dsa.title.accent}</span>
          </h2>
        </Reveal>

        <Reveal className="mt-10 md:mt-14">
          <ol className="flex flex-col items-center lg:flex-row lg:items-stretch">
            {dsa.nodes.map((node, i) => {
              const middle = i === 1;
              return (
                <Fragment key={node.title}>
                  {i > 0 && (
                    <li aria-hidden className="grid place-items-center py-2 lg:px-5 lg:py-0">
                      <span className="lg:hidden">
                        <Connector direction="down" />
                      </span>
                      <span className="hidden lg:block">
                        <Connector direction="right" />
                      </span>
                    </li>
                  )}
                  <li
                    className={`relative isolate w-full flex-1 overflow-hidden rounded-[24px] border bg-[rgba(16,16,19,0.6)] p-6 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] md:p-7 max-lg:max-w-[560px] ${
                      middle ? "border-gold-500/60" : "border-gold-line"
                    }`}
                  >
                    {middle && (
                      <div
                        aria-hidden
                        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(228,205,150,0.12),rgba(228,205,150,0)_70%)]"
                      />
                    )}
                    <div className="flex h-9 items-center justify-between gap-4">
                      <span className="label text-text-lo">{String(i + 1).padStart(2, "0")}</span>
                      {middle && (
                        <span
                          aria-hidden
                          className="block h-9 w-8 bg-[image:var(--gold-grad)] [mask-image:url(/brand/mark.png)] [mask-size:contain] [mask-position:center] [mask-repeat:no-repeat]"
                        />
                      )}
                    </div>
                    <h3 className={`mt-6 display-s ${middle ? "text-gold-100" : "text-text-hi"}`}>{node.title}</h3>
                    <p className="mt-2.5 text-text-md">{node.line}</p>
                  </li>
                </Fragment>
              );
            })}
          </ol>
          <p className="mt-8 text-[14px] leading-relaxed text-text-lo md:text-center">{dsa.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

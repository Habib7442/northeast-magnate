import {
  existingLoanPage as page,
  type ExistingLoanService,
} from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { PROFILE_ICONS } from "@/components/sections/loan/LoanProfiles";

/**
 * Existing-loan page: the three services (Takeover, Enhancement, ROI review),
 * written for the open tab. Stacked on phones, a row of three from md.
 */
export function ExistingLoanServices({
  services,
}: {
  services: readonly ExistingLoanService[];
}) {
  const { label, title } = page.servicesSection;

  return (
    <section
      aria-labelledby="services-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{label}</SectionLabel>
          <h2 id="services-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>
          </h2>
        </Reveal>

        <RevealStagger
          as="ul"
          className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 lg:gap-5"
          itemClassName="flex"
        >
          {services.map((s, i) => {
            const Icon = PROFILE_ICONS[s.icon];
            return (
              <div
                key={s.title}
                className="relative isolate flex w-full flex-col overflow-hidden rounded-[20px] border border-gold-line bg-ink-900 p-6 transition-colors duration-500 hover:border-gold-500/30 md:p-7"
              >
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_50%_at_50%_0%,rgba(228,205,150,0.07),rgba(228,205,150,0)_70%)]"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-full border border-gold-line text-gold-300">
                    <Icon size={20} strokeWidth={1.25} aria-hidden />
                  </span>
                  <span aria-hidden className="label text-text-lo">
                    0{i + 1} / 0{services.length}
                  </span>
                </div>
                <h3 className="mt-8 font-serif text-[1.625rem] leading-[1.1] tracking-[-0.01em] text-text-hi">
                  {s.title}
                </h3>
                <p className="mt-3 text-[15px] leading-relaxed text-text-md">{s.line}</p>
              </div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}

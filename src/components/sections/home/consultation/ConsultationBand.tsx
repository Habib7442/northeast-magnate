import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { consultationBand as copy } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ConsultationForm } from "@/components/forms/ConsultationForm";

/**
 * Home: compact "Free consultation" band, just before the FAQ. A glass-style
 * panel (no backdrop blur) with the title, a short line, the instant "Call me
 * now" form inline (one row on desktop, stacked on phones) and a link to book a
 * fixed time.
 */
export function ConsultationBand() {
  return (
    <section
      id="free-consultation"
      aria-labelledby="consult-band-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal className="relative isolate mx-auto max-w-[1240px] overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-6 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-10 lg:p-14">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[280px] bg-[radial-gradient(ellipse_55%_80%_at_50%_0%,rgba(228,205,150,0.08),transparent_75%)]"
          />
          <div className="max-w-[640px]">
            <SectionLabel>{copy.label}</SectionLabel>
            <h2 id="consult-band-title" className="mt-6 display-m text-text-hi">
              {copy.title.before} <span className="accent">{copy.title.accent}</span>
            </h2>
            <p className="mt-4 max-w-[52ch] text-text-md">{copy.line}</p>
          </div>

          <ConsultationForm mode="callback" inline className="mt-10" />

          <Link
            href={copy.appointmentLink.href}
            className="group mt-8 inline-flex min-h-11 items-center gap-2 font-medium text-gold-100 transition-colors duration-300 hover:text-gold-300"
          >
            <span className="link-underline">{copy.appointmentLink.label}</span>
            <ArrowRight
              aria-hidden
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-300 group-hover:translate-x-0.5"
            />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

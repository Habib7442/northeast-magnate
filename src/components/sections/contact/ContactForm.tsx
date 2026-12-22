import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { contactPage, isPlaceholder } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { Reveal } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { EnquiryForm } from "@/components/sections/shared/enquiry/EnquiryForm";

/**
 * Contact: the enquiry form in a glass-style panel (7/12; loan type optional, with
 * a "General question" option) and the office details card (5/12). Phones: form,
 * then details. No backdrop blur (flat background).
 */
export function ContactForm({ settings }: { settings: SiteSettings }) {
  const { form, details } = contactPage;
  const officer = settings.grievanceOfficer;

  return (
    <section
      id="enquire"
      aria-labelledby="message-title"
      className="scroll-mt-[calc(var(--header-h)+24px)] bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container grid gap-6 lg:grid-cols-12 lg:gap-8">
        <Reveal className="relative isolate overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8 md:p-10 lg:col-span-7">
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_20%_0%,rgba(228,205,150,0.07),rgba(228,205,150,0)_70%)]"
          />
          <h2 id="message-title" className="display-m text-text-hi">
            {form.title}
          </h2>
          <div className="mt-8">
            <EnquiryForm optionalLoan={form.general} />
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5">
          <aside
            aria-labelledby="office-title"
            className="rounded-[28px] border border-gold-line bg-ink-900 p-6 sm:p-8 md:p-10 lg:sticky lg:top-[120px]"
          >
            <h2 id="office-title" className="font-serif text-[1.625rem] leading-[1.15] tracking-[-0.01em] text-text-hi">
              {details.title}
            </h2>
            <dl className="mt-6 grid gap-6">
              <div>
                <dt className="label text-[11px] text-text-lo">{details.address}</dt>
                <dd className="mt-2 text-text-hi">
                  <Placeholder value={settings.address} />
                </dd>
              </div>
              <div>
                <dt className="label text-[11px] text-text-lo">{details.hours}</dt>
                <dd className="mt-2 text-text-hi">
                  <Placeholder value={settings.hours} />
                </dd>
              </div>
            </dl>
            <a
              href={settings.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold-line px-5 py-2.5 text-sm font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
            >
              {details.directions} <ArrowUpRight size={16} strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>

            <div className="mt-8 border-t border-gold-line pt-6 text-[14px] leading-relaxed text-text-md">
              <p>{details.grievance.text}</p>
              <p className="mt-2 text-text-hi">
                <Placeholder value={officer.name} />
                {" · "}
                {isPlaceholder(officer.email) ? (
                  <Placeholder value={officer.email} />
                ) : (
                  <a href={`mailto:${officer.email}`} className="link-gold text-gold-300">
                    {officer.email}
                  </a>
                )}
              </p>
              <Link href={details.grievance.link.href} className="link-gold mt-3 inline-flex items-center gap-1.5 text-gold-300">
                {details.grievance.link.label} <span aria-hidden>→</span>
              </Link>
            </div>
          </aside>
        </Reveal>
      </div>
    </section>
  );
}

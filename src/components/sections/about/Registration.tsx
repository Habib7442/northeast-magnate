import Link from "next/link";
import { aboutPage, footer } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { Reveal } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** About: a slim bordered panel with registration details, the DSA disclosure and two links. */
export function Registration({ settings }: { settings: SiteSettings }) {
  const { registration } = aboutPage;

  return (
    <section aria-labelledby="registration-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal className="rounded-[20px] border border-gold-line p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <SectionLabel>{registration.label}</SectionLabel>
              <h2 id="registration-title" className="sr-only">
                {registration.registrationLabel}
              </h2>
              <p className="mt-4 text-text-hi">
                <span className="text-text-lo">{registration.registrationLabel}: </span>
                <Placeholder value={settings.registration} />
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="max-w-[72ch] text-[14px] leading-relaxed text-text-md">{footer.disclosure}</p>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px]">
                {registration.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="link-gold inline-flex items-center gap-1.5 text-gold-300">
                      {link.label} <span aria-hidden>→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

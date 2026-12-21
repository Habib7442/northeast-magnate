import { contact } from "@/content/site";
import { Hero } from "@/components/sections/home/hero/Hero";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * PHASE 1 PREVIEW. A temporary home page that shows the foundation
 * (tokens, type scale, header/footer behaviour).
 * Phase 2 replaces it with the preloader and the real hero.
 */
export default function HomePage() {
  return (
    <>
      <Hero />

      <section className="bg-ink-900 py-[var(--section-y)]">
        <div className="site-container grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionLabel>FOUNDATION PREVIEW</SectionLabel>
            <h2 className="mt-6 display-m">
              Many banks. <span className="accent">One</span> honest advisor.
            </h2>
            <p className="mt-6 max-w-[48ch]">
              This page is a temporary Phase 1 preview of the design system. The preloader, hero and every home
              section arrive in Phases 2 and 3.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-[var(--radius-card)] border border-gold-line bg-ink-850 p-6">
              <p className="label text-text-lo">Home loan · Silchar</p>
              <p className="mt-4 font-serif text-[clamp(2.5rem,4vw,3.75rem)] leading-none whitespace-nowrap tabular-nums text-gold-grad">₹ 28,00,000</p>
              <p className="mt-3 body-s">Card · figure style</p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-gold-line bg-ink-850 p-6 transition-colors duration-[450ms] hover:border-gold-500/40">
              <p className="label text-text-lo">Type scale</p>
              <p className="mt-4 display-s">
                Display <span className="accent">small</span>
              </p>
              <p className="mt-2 body-l text-text-hi">Body large, Manrope</p>
              <p className="mt-1 body-s text-text-lo">Body small, meta and captions</p>
            </div>
            <div className="rounded-[var(--radius-card)] border border-gold-line bg-ink-850 p-6 sm:col-span-2">
              <p className="label text-text-lo">Placeholders (dashed outline in dev only)</p>
              <p className="mt-4 body-s">
                Phone: <Placeholder value={contact.phone} /> · Hours: <Placeholder value={contact.hours} />
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="enquire" className="py-[var(--section-y)]">
        <div className="site-container">
          <SectionLabel>SCROLL TEST</SectionLabel>
          <p className="mt-6 max-w-[60ch] display-s">
            Scroll down to see the header turn solid. It stays visible the whole time.
          </p>
          <div className="h-[60vh]" />
        </div>
      </section>
    </>
  );
}

import { faq, type FaqItem } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { WhatsAppIcon } from "@/components/brand/icons";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { FaqAccordion } from "./FaqAccordion";

/** FAQPage structured data, built from the same questions and answers. */
export function FaqSchema({ items }: { items: readonly FaqItem[] }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
  return (
    <script
      type="application/ld+json"
      // JSON from our own content; "<" escaped so it can't close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/**
 * Home section: FAQ. Desktop (lg+): the title block on the left (4/12, sticky at
 * 120px, CSS only) and the accordion on the right (8/12). Below lg: one column,
 * title block on top (not sticky).
 *
 * Loan pages pass their own `items` (and WhatsApp message); the FAQPage schema
 * is built from whichever items are shown.
 */
export function Faq({
  items = faq.items,
  whatsappPrefill,
}: {
  items?: readonly FaqItem[];
  whatsappPrefill?: string;
} = {}) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <FaqSchema items={items} />
      <div className="site-container grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:sticky lg:top-[120px] lg:col-span-4 lg:self-start">
          <SectionLabel>{faq.label}</SectionLabel>
          <h2 id="faq-title" className="mt-6 display-m text-text-hi">
            {faq.title.before}{" "}
            <span className="accent">{faq.title.accent}</span>
          </h2>
          <p className="mt-5 text-text-md">{faq.aside}</p>
          <WhatsAppLink
            prefill={whatsappPrefill}
            className="mt-7 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40">
            <WhatsAppIcon /> {faq.cta.label}
          </WhatsAppLink>
        </Reveal>

        <div className="lg:col-span-8">
          <FaqAccordion items={items} />
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import { brand, emiCalculator, emiPage, seo } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { EmiCalculator } from "@/components/sections/shared/emi/EmiCalculator";
import { PageHero } from "@/components/sections/shared/PageHero";
import { Faq } from "@/components/sections/home/faq/Faq";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";

export const metadata: Metadata = {
  title: seo.emiCalculator.title,
  description: seo.emiCalculator.description,
  alternates: { canonical: "/emi-calculator" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: `${seo.emiCalculator.title} | ${brand.name}`,
    description: seo.emiCalculator.description,
    url: "/emi-calculator",
    images: [defaultOgImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${seo.emiCalculator.title} | ${brand.name}`,
    description: seo.emiCalculator.description,
  },
};

/**
 * Standalone EMI calculator (PRD F3): page header, the calculator (same
 * component as the home section), "How EMI works" in plain words, an EMI FAQ
 * and the final CTA.
 */
export default function EmiCalculatorPage() {
  const { explainer } = emiPage;

  return (
    <>
      <PageHero
        compact
        id="emi-page-title"
        crumb={{ label: "EMI Calculator", href: "/emi-calculator" }}
        label={emiCalculator.label}
        title={emiCalculator.title}
        sub={emiCalculator.sub}
      />

      <section aria-label="EMI calculator" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
        <Reveal className="site-container">
          <div className="mx-auto max-w-[1120px]">
            <EmiCalculator />
          </div>
        </Reveal>
      </section>

      <section
        aria-labelledby="emi-explainer-title"
        className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
      >
        <div className="site-container">
          <Reveal className="max-w-[720px]">
            <SectionLabel>{explainer.label}</SectionLabel>
            <h2 id="emi-explainer-title" className="mt-6 display-m text-text-hi">
              {explainer.title.before} <span className="accent">{explainer.title.accent}</span>
            </h2>
          </Reveal>
          <RevealStagger
            as="ol"
            className="mt-12 grid gap-5 md:grid-cols-3"
            itemClassName="rounded-[24px] border border-gold-line bg-ink-900 p-6 sm:p-8"
          >
            {explainer.points.map((p, i) => (
              <div key={p.title}>
                <span className="font-mono text-[13px] text-gold-300">0{i + 1}</span>
                <h3 className="mt-4 display-s text-text-hi">{p.title}</h3>
                <p className="mt-3 text-text-md">{p.body}</p>
              </div>
            ))}
          </RevealStagger>
          <Reveal>
            <p className="mt-8 max-w-[70ch] body-s text-text-lo">{explainer.note}</p>
          </Reveal>
        </div>
      </section>

      <Faq items={emiPage.faq} whatsappPrefill={emiPage.whatsappPrefill} />
      <FinalCta whatsappPrefill={emiPage.whatsappPrefill} />
    </>
  );
}

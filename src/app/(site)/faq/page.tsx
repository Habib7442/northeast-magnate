import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { brand, faqPage as page, navActions } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/sections/shared/PageHero";
import { FaqSchema } from "@/components/sections/home/faq/Faq";
import { FaqAccordion } from "@/components/sections/home/faq/FaqAccordion";
import { FinalCta } from "@/components/sections/home/final-cta/FinalCta";

const { seo } = page;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: "/faq",
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/**
 * /faq: every general question, grouped (General, Documents, Loans, Privacy).
 * Desktop: a sticky list of the groups on the left (4/12), the accordions on
 * the right (8/12). One FAQPage schema covers all of them.
 */
export default function FaqPage() {
  const all = page.groups.flatMap((g) => g.items);

  return (
    <>
      <FaqSchema items={all} />
      <PageHero
        id="faq-page-title"
        crumb={{ label: "FAQ", href: "/faq" }}
        label={page.hero.label}
        title={page.hero.title}
        sub={page.hero.sub}
      >
        <ButtonLink href={navActions.consult.href}>
          {navActions.consult.label} <ArrowRight size={18} strokeWidth={1.5} />
        </ButtonLink>
        <WhatsAppLink
          prefill={page.whatsappPrefill}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-6 py-3 font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
        >
          <WhatsAppIcon /> Ask on WhatsApp
        </WhatsAppLink>
      </PageHero>

      <div className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
        <div className="site-container grid gap-12 lg:grid-cols-12 lg:gap-8">
          <nav
            aria-label="FAQ sections"
            className="hidden lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:col-span-3 lg:block lg:self-start"
          >
            <ul className="space-y-1 border-l border-gold-line">
              {page.groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="-ml-px flex min-h-11 items-center border-l border-transparent pl-5 text-text-md transition-colors duration-300 hover:border-gold-300 hover:text-gold-100"
                  >
                    {g.title}
                    <span className="ml-3 font-mono text-[12px] text-text-lo">{g.items.length}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="space-y-16 lg:col-span-8 lg:col-start-5 md:space-y-20">
            {page.groups.map((g, i) => (
              <section
                key={g.id}
                id={g.id}
                aria-labelledby={`${g.id}-title`}
                className="scroll-mt-[calc(var(--header-h)+24px)]"
              >
                <Reveal>
                  <p className="label text-text-lo">0{i + 1}</p>
                  <h2 id={`${g.id}-title`} className="mt-3 mb-8 display-m text-text-hi">
                    {g.title}
                  </h2>
                </Reveal>
                <FaqAccordion items={g.items} />
              </section>
            ))}
          </div>
        </div>
      </div>

      <FinalCta whatsappPrefill={page.whatsappPrefill} />
    </>
  );
}

import type { Metadata } from "next";
import { brand, freeConsultationPage as page } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { Reveal } from "@/components/motion/Reveal";
import { PageHero } from "@/components/sections/shared/PageHero";
import { ConsultationTabs } from "@/components/sections/consultation/ConsultationTabs";
import { NextSteps } from "@/components/sections/consultation/NextSteps";

const { seo } = page;

export const metadata: Metadata = {
  title: { absolute: seo.title },
  description: seo.description,
  alternates: { canonical: page.path },
  openGraph: {
    type: "website",
    siteName: brand.name,
    locale: "en_IN",
    title: seo.title,
    description: seo.description,
    url: page.path,
    images: [defaultOgImage],
  },
  twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
};

/**
 * /free-consultation: hero, then the "Call me now" / "Book an appointment"
 * forms in a glass panel with "What happens next" beside it (below it on
 * phones and tablets).
 */
export default function FreeConsultationPage() {
  return (
    <>
      <PageHero
        id="consultation-title"
        crumb={{ label: "Free consultation", href: page.path }}
        label={page.hero.label}
        title={page.hero.title}
        sub={page.hero.sub}
      />

      <section
        aria-label={page.tabs.label}
        className="bg-ink-950 pb-[clamp(80px,12vh,160px)]"
      >
        <div className="site-container grid gap-8 lg:grid-cols-12 lg:gap-10">
          <Reveal className="min-w-0 lg:col-span-8">
            <ConsultationTabs />
          </Reveal>
          <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:col-span-4 lg:self-start">
            <NextSteps />
          </Reveal>
        </div>
      </section>

    </>
  );
}

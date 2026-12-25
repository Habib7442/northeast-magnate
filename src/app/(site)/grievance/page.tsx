import type { Metadata } from "next";
import { brand, flags, grievanceForm, grievancePage as page } from "@/content/site";
import { defaultOgImage } from "@/lib/seo";
import { getSiteSettings } from "@/lib/settings";
import { ContactRows } from "@/components/sections/shared/ContactRows";
import { PageHero } from "@/components/sections/shared/PageHero";
import { PolicyBlockView, PolicyLayout } from "@/components/sections/shared/PolicyLayout";
import { GrievanceForm } from "@/components/sections/grievance/GrievanceForm";
import { GrievanceOfficerCard } from "@/components/sections/grievance/GrievanceOfficerCard";
import { GrievanceTimeline } from "@/components/sections/grievance/GrievanceTimeline";

const { seo } = page;

/** The online form is the last section; it is hidden until the admin panel is ready. */
const sections = page.sections.filter((s) => flags.showGrievanceForm || s.id !== "raise-online");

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
 * /grievance: how to raise a complaint, who handles it, where to go next (the
 * bank, RBI, the Data Protection Board) and the online complaint form.
 * The page layout is shared with /refund-policy (PolicyLayout).
 */
export default async function GrievancePage() {
  const settings = await getSiteSettings();

  return (
    <>
      <PageHero
        compact
        id="grievance-title"
        crumb={{ label: "Grievance", href: page.path }}
        label={page.hero.label}
        title={page.hero.title}
        sub={page.hero.intro}
      />

      <PolicyLayout
        contentsTitle={page.contentsTitle}
        sections={sections}
        closing={page.closing}
        renderBlock={(block) => {
          switch (block.type) {
            case "contactRows":
              return <ContactRows settings={settings} whatsappPrefill={page.whatsappPrefill} />;
            case "officer":
              return <GrievanceOfficerCard settings={settings} />;
            case "timeline":
              return <GrievanceTimeline />;
            case "form":
              return (
                <>
                  <p className="border-l-2 border-gold-300/60 pl-4 text-text-hi">{grievanceForm.note}</p>
                  <div className="relative isolate overflow-hidden rounded-[28px] border border-gold-line bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8">
                    <GrievanceForm />
                  </div>
                </>
              );
            default:
              return <PolicyBlockView block={block} />;
          }
        }}
      />
    </>
  );
}

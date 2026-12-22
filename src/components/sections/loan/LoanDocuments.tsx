import { loanPageCopy as copy, type LoanPage } from "@/content/site";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { DocumentTabs } from "./DocumentTabs";

/**
 * Loan page: documents. Tabs + checklist + note on the left (8/12); a small
 * glass-style help card with a WhatsApp button on the right (4/12, below the
 * list on phones). The card is translucent with an inset highlight, but has no
 * backdrop blur: it sits on a flat background, where a blur would cost GPU time
 * for nothing.
 */
export function LoanDocuments({
  documents,
  whatsappPrefill,
}: {
  documents: LoanPage["documents"];
  whatsappPrefill: string;
}) {
  const { title, help } = copy.documents;

  return (
    <section
      id="documents"
      aria-labelledby="documents-title"
      className="scroll-mt-[calc(var(--header-h)+24px)] bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <Reveal>
          <SectionLabel>{copy.documents.label}</SectionLabel>
          <h2 id="documents-title" className="mt-6 display-m text-text-hi">
            {title.before} <span className="accent">{title.accent}</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-10 md:mt-12 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <DocumentTabs
              tabs={documents.tabs ?? copy.documents.tabs}
              lists={[documents.salaried, documents.selfEmployed]}
            />
            <p className="mt-6 max-w-[64ch] text-[14px] leading-relaxed text-text-lo">
              {documents.note}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-4 lg:pt-[60px]">
            <aside className="relative isolate overflow-hidden rounded-[20px] border border-gold-line bg-[rgba(16,16,19,0.55)] p-6 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] md:p-7">
              <div
                aria-hidden
                className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(228,205,150,0.08),rgba(228,205,150,0)_70%)]"
              />
              <h3 className="font-serif text-[1.375rem] leading-[1.15] tracking-[-0.01em] text-text-hi">
                {help.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-text-md">
                {help.body}
              </p>
              <WhatsAppLink
                prefill={whatsappPrefill}
                className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-gold-line bg-ink-950/60 px-5 py-2.5 text-sm font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
              >
                <WhatsAppIcon size={18} /> {help.cta}
              </WhatsAppLink>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

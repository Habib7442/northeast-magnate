import Link from "next/link";
import { existingLoanPage, loanName, loansOverview, loanTypes } from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/**
 * /loans quick guide: one row per need, hairline dividers, the matching loan as a
 * gold link on the right. The whole row is the link's hit area (stretched ::after).
 * Rows fade in one after another. Hover (CSS): row background ink-900, arrow 4px right.
 */
export function LoanGuide() {
  const { guide } = loansOverview;

  return (
    <section aria-labelledby="guide-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{guide.label}</SectionLabel>
          <h2 id="guide-title" className="mt-6 display-m text-text-hi">
            {guide.title.before} <span className="accent">{guide.title.accent}</span>
          </h2>
        </Reveal>

        <RevealStagger
          as="ul"
          className="mt-10 border-t border-gold-line md:mt-12"
          itemClassName="group relative border-b border-gold-line transition-colors duration-300 hover:bg-ink-900"
        >
          {guide.rows.map((row) => {
            const loan = loanTypes.find((l) => l.slug === row.slug);
            const link =
              row.slug === "existing-loan"
                ? { href: existingLoanPage.path, label: guide.existingLabel }
                : loan && { href: `/loans/${loan.slug}`, label: loanName(loan) };
            if (!link) return null;
            return (
              <div
                key={row.slug}
                className="flex flex-col gap-2 px-1 py-5 sm:px-4 md:flex-row md:items-center md:justify-between md:gap-8 md:py-6"
              >
                <p className="font-serif text-[1.375rem] leading-[1.2] tracking-[-0.01em] text-text-hi md:text-[1.75rem]">
                  {row.need}
                </p>
                <Link
                  href={link.href}
                  className="inline-flex shrink-0 items-center gap-2 font-medium text-gold-300 after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold-300 focus-visible:after:outline-solid"
                >
                  {link.label}
                  <span
                    aria-hidden
                    className="transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0"
                  >
                    →
                  </span>
                </Link>
              </div>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}

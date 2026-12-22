import Link from "next/link";
import { loanName, loanPages, loansOverview, loanTypes } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** "6 documents", or "6–7 documents" when the two lists on the loan page differ. */
function documentsCount(slug: string): string | null {
  const docs = loanPages[slug]?.documents;
  if (!docs) return null;
  const a = docs.salaried.length;
  const b = docs.selfEmployed.length;
  const count = a === b ? String(a) : `${Math.min(a, b)}–${Math.max(a, b)}`;
  return loansOverview.compare.documentsCount.replace("{count}", count);
}

/**
 * /loans comparison. md+: a table with hairline borders (mono uppercase header).
 * Phones: one stacked card per loan. No interest rates, on purpose.
 */
export function LoanCompare() {
  const { compare } = loansOverview;
  const rows = loanTypes.flatMap((loan) => {
    const row = compare.rows[loan.slug];
    const docs = documentsCount(loan.slug);
    return row && docs ? [{ loan, name: loanName(loan), docs, ...row }] : [];
  });

  const docsLink = (slug: string, name: string) => (
    <Link
      href={`/loans/${slug}#documents`}
      aria-label={`${compare.documentsLink}: ${name} documents`}
      className="link-gold text-gold-300"
    >
      {compare.documentsLink}
    </Link>
  );

  return (
    <section aria-labelledby="compare-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{compare.label}</SectionLabel>
          <h2 id="compare-title" className="sr-only">
            {compare.title}
          </h2>
        </Reveal>

        <Reveal className="mt-8 md:mt-10">
          {/* md+: table */}
          <table className="hidden w-full border-collapse text-left md:table">
            <thead>
              <tr className="border-b border-gold-line">
                {[compare.columns.loan, compare.columns.bestFor, compare.columns.security, compare.columns.documents].map(
                  (label) => (
                    <th key={label} scope="col" className="label py-4 pr-6 font-normal text-text-lo last:pr-0">
                      {label}
                    </th>
                  ),
                )}
              </tr>
            </thead>
            <tbody className="text-text-md">
              {rows.map(({ loan, name, bestFor, security, docs }) => (
                <tr key={loan.slug} className="border-b border-gold-line align-top">
                  <th scope="row" className="py-5 pr-6 font-normal">
                    <Link
                      href={`/loans/${loan.slug}`}
                      className="link-gold font-serif text-[1.25rem] leading-[1.2] whitespace-nowrap text-gold-300"
                    >
                      {name}
                    </Link>
                  </th>
                  <td className="py-5 pr-6 lg:max-w-[32ch]">{bestFor}</td>
                  <td className="py-5 pr-6">{security}</td>
                  <td className="py-5 whitespace-nowrap">
                    {docs} <span aria-hidden className="px-1 text-text-lo">·</span>{" "}
                    {docsLink(loan.slug, name)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Phones: stacked cards */}
          <ul className="grid gap-4 md:hidden">
            {rows.map(({ loan, name, bestFor, security, docs }) => (
              <li key={loan.slug} className="rounded-[20px] border border-gold-line bg-ink-900 p-5">
                <h3>
                  <Link
                    href={`/loans/${loan.slug}`}
                    className="font-serif text-[1.375rem] leading-[1.2] text-gold-300"
                  >
                    {name} <span aria-hidden>→</span>
                  </Link>
                </h3>
                <dl className="mt-4 grid gap-3 text-[15px] text-text-md">
                  <div>
                    <dt className="label text-[11px] text-text-lo">{compare.columns.bestFor}</dt>
                    <dd className="mt-1">{bestFor}</dd>
                  </div>
                  <div>
                    <dt className="label text-[11px] text-text-lo">{compare.columns.security}</dt>
                    <dd className="mt-1">{security}</dd>
                  </div>
                  <div>
                    <dt className="label text-[11px] text-text-lo">{compare.columns.documents}</dt>
                    <dd className="mt-1">
                      {docs} <span aria-hidden className="px-1 text-text-lo">·</span>{" "}
                      {docsLink(loan.slug, name)}
                    </dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>

          <p className="mt-6 max-w-[64ch] text-[14px] leading-relaxed text-text-lo">{compare.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

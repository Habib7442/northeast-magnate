import { refundPolicyPage, refundTerms } from "@/content/site";
import { formatINR } from "@/lib/format";

const { example } = refundPolicyPage;
const charge = refundTerms.filePreparationCharge;
/** Never below zero: a fee at or under the charge has no refund. */
const refundFor = (fee: number) => Math.max(0, fee - charge);

const BOX =
  "flex flex-1 flex-col items-center justify-center gap-2 rounded-[16px] border px-3 py-5 text-center";

function Operator({ sign, word }: { sign: string; word: string }) {
  return (
    <span className="grid shrink-0 place-items-center font-serif text-[1.75rem] leading-none text-gold-300">
      <span aria-hidden>{sign}</span>
      <span className="sr-only">{word}</span>
    </span>
  );
}

/**
 * "How your refund works": fee paid − File Preparation Charge = refund, as three
 * boxes (stacked on phones), then the examples table. The amounts are worked out
 * from `refundTerms`, so they always agree with the policy text.
 */
export function RefundExample() {
  const fee = refundTerms.exampleFees[0];

  return (
    <div className="pt-4">
      <div className="relative isolate overflow-hidden rounded-[24px] border border-gold-500/40 bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-7">
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_80%_at_50%_0%,rgba(228,205,150,0.12),rgba(228,205,150,0)_70%)]"
        />
        <h3 className="display-s text-text-hi">
          {example.title.before} <span className="accent">{example.title.accent}</span> {example.title.after}
        </h3>

        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row">
          <div className={`${BOX} border-gold-line bg-ink-900`}>
            <span className="text-[14px] leading-snug">{example.paid}</span>
            <span className="font-serif text-[1.75rem] leading-none whitespace-nowrap text-text-hi">{formatINR(fee)}</span>
          </div>
          <Operator sign="−" word="minus" />
          <div className={`${BOX} border-gold-line bg-ink-900`}>
            <span className="text-[14px] leading-snug">{example.charge}</span>
            <span className="font-serif text-[1.75rem] leading-none whitespace-nowrap text-text-hi">{formatINR(charge)}</span>
          </div>
          <Operator sign="=" word="equals" />
          <div className={`${BOX} border-gold-500/40 bg-ink-850`}>
            <span className="text-[14px] leading-snug text-text-hi">{example.refund}</span>
            <span className="text-gold-grad font-serif text-[2.25rem] leading-none whitespace-nowrap">
              {formatINR(refundFor(fee))}
            </span>
          </div>
        </div>
      </div>

      <table className="mt-10 w-full border-collapse text-left text-[15px] leading-snug sm:text-[1.0625rem]">
        <caption className="pb-4 text-left display-s text-text-hi">{example.tableTitle}</caption>
        <thead>
          <tr className="border-b border-gold-500/40 align-bottom text-[14px] text-text-md">
            <th scope="col" className="py-3 pr-3 font-medium">{example.columns.paid}</th>
            <th scope="col" className="px-3 py-3 font-medium">{example.columns.charge}</th>
            <th scope="col" className="py-3 pl-3 text-right font-medium">{example.columns.refund}</th>
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {refundTerms.exampleFees.map((f) => (
            <tr key={f} className="border-b border-gold-line">
              <td className="py-4 pr-3">{formatINR(f)}</td>
              <td className="px-3 py-4">{formatINR(charge)}</td>
              <td className="py-4 pl-3 text-right font-semibold text-gold-300">{formatINR(refundFor(f))}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-4 text-[15px] leading-relaxed">{example.note}</p>
    </div>
  );
}

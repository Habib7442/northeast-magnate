import Link from "next/link";
import { existingLoanInfoCard as card } from "@/content/site";

/**
 * Third card under the "Existing loan" tab, next to the two takeover cards: the
 * three services in one line each, and a link to /loans/existing-loan. Same
 * frame as the "Not sure which loan?" card (ink-900, soft gold glow, no photo).
 */
export function ExistingLoanInfoCard() {
  const { title } = card;

  return (
    <article className="group relative isolate flex aspect-[4/5] flex-col overflow-hidden rounded-[20px] border border-gold-line bg-ink-900 transition-colors duration-500 ease-out hover:border-gold-500/40">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_90%_55%_at_50%_0%,rgba(228,205,150,0.16),rgba(228,205,150,0)_70%)]"
      />

      <div className="flex flex-1 flex-col justify-center p-5 sm:p-6">
        <ol className="border-t border-gold-line">
          {card.services.map((s, i) => (
            <li
              key={s.title}
              className="grid grid-cols-[2rem_1fr] gap-x-2 border-b border-gold-line py-3.5"
            >
              <span aria-hidden className="label pt-0.5 text-[11px] text-gold-300">
                0{i + 1}
              </span>
              <span>
                <span className="block font-serif text-[1.25rem] leading-[1.15] text-text-hi">
                  {s.title}
                </span>
                <span className="mt-1 block text-[14px] leading-snug text-text-md">
                  {s.line}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </div>

      <div className="p-5 pt-0 sm:p-6 sm:pt-0">
        <h3 className="display-s text-text-hi">
          <Link
            href={card.cta.href}
            className="after:absolute after:inset-0 after:z-[1] after:rounded-[20px] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-gold-300 focus-visible:after:outline-solid"
          >
            {title.before} <span className="accent">{title.accent}</span>{" "}
            {title.after}
          </Link>
        </h3>
        <span
          aria-hidden
          className="mt-4 inline-flex items-center gap-1.5 font-mono text-[12px] text-gold-300"
        >
          {card.cta.label}
          <span className="transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:group-hover:translate-x-0">
            →
          </span>
        </span>
      </div>
    </article>
  );
}

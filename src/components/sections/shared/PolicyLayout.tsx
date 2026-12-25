import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import type { PolicyBlock, PolicyBullet, PolicyLink, PolicySection } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { PlaceholderText } from "@/components/ui/Placeholder";
import { cn } from "@/lib/cn";

const number = (i: number) => String(i + 1).padStart(2, "0");

const LINK = "text-gold-100 underline decoration-gold-line underline-offset-4 hover:decoration-gold-300";

/** Text with placeholders outlined and the first match of each `links` phrase linked. */
export function PolicyText({ text, links = [] }: { text: string; links?: readonly PolicyLink[] }): ReactNode {
  const link = links.find((l) => text.includes(l.text));
  if (!link) return <PlaceholderText text={text} />;
  const at = text.indexOf(link.text);
  const rest = links.filter((l) => l !== link);
  return (
    <>
      <PolicyText text={text.slice(0, at)} links={rest} />
      {/^[/#]/.test(link.href) ? (
        <Link href={link.href} className={LINK}>
          {link.text}
        </Link>
      ) : (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className={LINK}>
          {link.text}
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      )}
      <PolicyText text={text.slice(at + link.text.length)} links={rest} />
    </>
  );
}

/** Paragraphs, bullets and numbered steps: the blocks every policy page shares. */
export function PolicyBlockView({ block }: { block: PolicyBlock }) {
  switch (block.type) {
    case "text":
      return (
        <p>
          <PolicyText text={block.text} links={block.links} />
        </p>
      );
    case "bullets":
      return (
        <ul className="space-y-3">
          {block.items.map((bullet) => {
            const { lead, text, sub }: Exclude<PolicyBullet, string> =
              typeof bullet === "string" ? { text: bullet } : bullet;
            return (
              <li key={`${lead ?? ""}${text}`} className="relative pl-6">
                <span aria-hidden className="absolute top-[0.7em] left-0 size-1.5 bg-gold-300" />
                {lead && <strong className="font-semibold text-text-hi">{lead} </strong>}
                <PolicyText text={text} links={block.links} />
                {sub && (
                  <ul className="mt-3 space-y-2">
                    {sub.map((s) => (
                      <li key={s} className="relative pl-6">
                        <span aria-hidden className="absolute top-[0.85em] left-0 h-px w-3 bg-gold-300/60" />
                        {s}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      );
    case "steps":
      return (
        <ol className="space-y-5">
          {block.items.map((item, i) => (
            <li key={item} className="flex gap-4">
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-full border border-gold-line font-mono text-[13px] text-gold-300"
              >
                {i + 1}
              </span>
              <span className="min-w-0 pt-0.5">
                <PlaceholderText text={item} />
              </span>
            </li>
          ))}
        </ol>
      );
  }
}

/**
 * Body of the policy pages (/refund-policy, /grievance, /privacy-policy, /terms), under the PageHero.
 * Desktop: a sticky table of contents on the left (it scrolls if the window is short), the text (max 760px) on the
 * right. Phones: the same list on top as "On this page". `renderBlock` draws each
 * block, so a page can add its own next to PolicyBlockView. `lead` goes above the
 * first section (on phones, above the contents list too).
 */
export function PolicyLayout<Extra>({
  contentsTitle,
  sections,
  renderBlock,
  closing,
  lead,
}: {
  contentsTitle: string;
  sections: readonly PolicySection<Extra>[];
  renderBlock: (block: PolicyBlock | Extra) => ReactNode;
  closing: string;
  lead?: ReactNode;
}) {
  return (
    <div className="bg-ink-950 pt-6 pb-[clamp(80px,12vh,160px)] lg:pt-12">
      <div className="site-container grid gap-14 lg:grid-cols-12 lg:gap-8">
        <nav
          aria-labelledby="contents-title"
          className={cn(
            "rounded-[20px] border border-gold-line p-5 lg:sticky lg:top-[calc(var(--header-h)+32px)] lg:col-span-4 lg:self-start lg:max-h-[calc(100svh-var(--header-h)-48px)] lg:overflow-y-auto lg:rounded-none lg:border-0 lg:p-0 lg:pr-8",
            lead && "lg:row-span-2",
          )}
        >
          <h2 id="contents-title" className="label text-text-lo">
            {contentsTitle}
          </h2>
          <ol className="mt-3 lg:mt-5 lg:border-l lg:border-gold-line">
            {sections.map((s, i) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  className="flex min-h-11 items-baseline gap-3 py-2.5 text-[15px] leading-snug text-text-md transition-colors duration-300 hover:text-gold-100 lg:-ml-px lg:border-l lg:border-transparent lg:pl-5 lg:hover:border-gold-300"
                >
                  <span aria-hidden className="font-mono text-[12px] text-gold-300">
                    {number(i)}
                  </span>
                  <span>{[s.title.before, s.title.accent, s.title.after].filter(Boolean).join(" ")}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {lead && <div className="max-w-[760px] min-w-0 max-lg:order-first lg:col-span-8">{lead}</div>}

        <div className="max-w-[760px] min-w-0 lg:col-span-8">
          {sections.map((s, i) => (
            <section
              key={s.id}
              id={s.id}
              aria-labelledby={`${s.id}-title`}
              className="scroll-mt-[calc(var(--header-h)+24px)] border-b border-gold-line py-12 first:pt-0 md:py-16"
            >
              <Reveal>
                <p aria-hidden className="label text-gold-300">
                  {number(i)}
                </p>
                <h2 id={`${s.id}-title`} className="mt-3 display-m text-text-hi">
                  {s.title.before} <span className="accent">{s.title.accent}</span>
                  {s.title.after ? ` ${s.title.after}` : null}
                </h2>
                <div className="mt-6 space-y-5 text-[1.0625rem] leading-[1.75] text-text-md">
                  {s.blocks.map((block, j) => (
                    <Fragment key={j}>{renderBlock(block)}</Fragment>
                  ))}
                </div>
              </Reveal>
            </section>
          ))}

          <Reveal className="mt-12 rounded-[20px] border border-gold-line bg-ink-900 p-6 md:mt-16 md:p-10">
            <p className="font-serif text-[1.5rem] leading-[1.3] text-text-hi md:text-[1.75rem]">{closing}</p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

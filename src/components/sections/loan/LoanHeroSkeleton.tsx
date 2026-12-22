/** One static placeholder bar (no shimmer: no looping animation on the site). */
function Bar({ className }: { className: string }) {
  return <span className={`block rounded-full bg-[rgba(243,238,226,0.05)] ${className}`} />;
}

/**
 * Fallback for the loan hero while the loan's content streams in after a
 * client-side navigation. Same section box, columns and card frame as LoanHero,
 * so nothing shifts when the real hero replaces it. Initial loads of the seven
 * prerendered pages never show it.
 */
export function LoanHeroSkeleton() {
  return (
    <section
      aria-busy="true"
      className="relative isolate overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(32px,6vh,64px))] pb-[clamp(64px,10vh,120px)] lg:flex lg:min-h-[80svh] lg:items-center lg:pb-[clamp(48px,7vh,80px)]"
    >
      <span className="sr-only">Loading</span>
      <div
        aria-hidden
        className="site-container grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10"
      >
        <div className="lg:col-span-6">
          <Bar className="h-3 w-36" />
          <div className="mt-7 space-y-3">
            <Bar className="h-[clamp(2rem,3.6vw,3.5rem)] w-[85%]" />
            <Bar className="h-[clamp(2rem,3.6vw,3.5rem)] w-[60%]" />
          </div>
          <div className="mt-6 max-w-[48ch] space-y-2.5">
            <Bar className="h-3.5 w-full" />
            <Bar className="h-3.5 w-[92%]" />
            <Bar className="h-3.5 w-[55%]" />
          </div>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Bar className="h-11 w-full sm:w-52" />
            <Bar className="h-11 w-full sm:w-52" />
          </div>
        </div>
        <div className="lg:col-span-6">
          <div className="aspect-[4/5] w-full rounded-[24px] border border-gold-line bg-ink-900 md:max-w-[560px] lg:ml-auto lg:max-w-[min(100%,calc(64svh*0.8))]" />
        </div>
      </div>
    </section>
  );
}

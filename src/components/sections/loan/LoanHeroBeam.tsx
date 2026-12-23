/**
 * The home hero's lamplight, smaller and softer, and static (CSS gradients and a
 * mask only; no animation, blur or blend modes). Sits over the text column on
 * desktop, centred on phones.
 */
export function LoanHeroBeam() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[var(--header-h)] bottom-0 -z-10"
    >
      <div className="absolute top-0 left-1/2 h-[60%] w-[120vw] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,rgba(244,232,200,0.07)_0%,rgba(228,205,150,0.035)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:w-[min(720px,90vw)] lg:left-[28%]" />
      <div className="absolute top-0 left-1/2 w-[64vw] -translate-x-1/2 md:w-[min(380px,50vw)] lg:left-[28%]">
        <div className="h-px bg-[linear-gradient(to_right,transparent,rgba(244,232,200,0.7)_30%,rgba(251,245,228,0.85)_50%,rgba(244,232,200,0.7)_70%,transparent)]" />
        <div className="h-[44px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.16),transparent_70%)]" />
      </div>
    </div>
  );
}

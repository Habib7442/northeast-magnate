/**
 * The home hero's lamplight (same layers and strengths as HeroBeam), static:
 * CSS gradients and a mask only, no animation, blur or blend modes. Used by the
 * centred page heroes (/loans, /login).
 */
export function PageHeroBeam() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-[var(--header-h)] bottom-0 -z-10 [--wash-peak:rgba(244,232,200,0.10)] [--wash-mid:rgba(228,205,150,0.046)] [--beam-ambient:rgba(228,205,150,0.075)] md:[--wash-peak:rgba(244,232,200,0.13)] md:[--wash-mid:rgba(228,205,150,0.06)] md:[--beam-ambient:rgba(228,205,150,0.10)]"
    >
      <div className="absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(ellipse_50%_40%_at_50%_0%,var(--beam-ambient),transparent_70%)]" />
      <div className="absolute top-0 left-1/2 h-[70%] w-[140vw] -translate-x-1/2 bg-[radial-gradient(ellipse_50%_85%_at_50%_0%,var(--wash-peak)_0%,var(--wash-mid)_40%,transparent_75%)] [mask-image:linear-gradient(to_bottom,black_0%,black_30%,transparent_100%)] md:w-[min(900px,110vw)]" />
      <div className="absolute top-0 left-1/2 w-[80vw] -translate-x-1/2 md:w-[min(560px,70vw)]">
        <div className="h-px bg-[linear-gradient(to_right,transparent,#F4E8C8_30%,#FBF5E4_50%,#F4E8C8_70%,transparent)]" />
        <div className="h-[60px] bg-[radial-gradient(ellipse_60%_100%_at_50%_0%,rgba(251,245,228,0.28),transparent_70%)]" />
      </div>
    </div>
  );
}

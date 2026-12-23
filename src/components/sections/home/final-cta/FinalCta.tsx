import { finalCta } from "@/content/site";
import { getSiteSettings } from "@/lib/settings";
import { FinalCtaPanel } from "./FinalCtaPanel";

/**
 * Home section: final CTA, just before the footer. A rounded panel (max 1240px)
 * over the outline wordmark "NORTHEAST MAGNATE": 1px gold stroke at 10%, no
 * fill, static, centred on the panel's bottom edge so the panel hides its top
 * half. The wordmark is hidden on phones.
 */
export async function FinalCta({
  ctaHref,
  whatsappPrefill,
}: { ctaHref?: string; whatsappPrefill?: string } = {}) {
  const { phone, whatsapp } = await getSiteSettings();
  return (
    <section
      aria-labelledby="final-cta-title"
      className="overflow-hidden bg-ink-950 pb-[clamp(80px,12vh,160px)]"
    >
      <div className="site-container">
        <div className="relative mx-auto max-w-[1240px]">
          <p
            aria-hidden
            className="pointer-events-none absolute bottom-0 left-1/2 hidden -translate-x-1/2 translate-y-1/2 font-serif text-[length:var(--wordmark)] leading-none tracking-[-0.01em] whitespace-nowrap text-transparent select-none [--wordmark:10.5vw] [-webkit-text-stroke:1px_rgba(228,205,150,0.10)] md:block"
          >
            {finalCta.wordmark}
          </p>
          <FinalCtaPanel
            ctaHref={ctaHref}
            whatsappPrefill={whatsappPrefill}
            phone={phone}
            whatsapp={whatsapp}
          />
        </div>
      </div>
    </section>
  );
}

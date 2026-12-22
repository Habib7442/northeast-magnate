"use client";

import { useState } from "react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { coverageCities, contactPage } from "@/content/site";
import projection from "@/content/ne-map.json";

/** Silchar's spot on the dotted NE map, in % of the map box (same projection as the home map). */
const office = coverageCities.find((c) => c.main);
const pin = office
  ? {
      left: `${(((office.lon - projection.lonMin) * projection.cosLat * projection.scale) / projection.width) * 100}%`,
      top: `${(((projection.latMax - office.lat) * projection.scale) / projection.height) * 100}%`,
    }
  : { left: "50%", top: "50%" };

/**
 * Contact map. For speed and privacy nothing loads from Google until the visitor
 * asks: first a static dark placeholder (the dotted NE map, a gold pin, "Show
 * map"); on click, the Google Maps iframe. The dark style (CSS filter) goes on
 * the wrapper only once the iframe has loaded; the iframe fades in.
 *
 * An iframe's load event fires even when Google refuses or fails to draw the
 * map (blocked, offline, CSP), and onError never fires for that. So once the map
 * is requested, an "Open in Google Maps" link stays on the frame for good.
 */
export function OfficeMap({ embedUrl, mapUrl }: { embedUrl: string; mapUrl: string }) {
  const { map } = contactPage;
  const [show, setShow] = useState(false);
  const [loaded, setLoaded] = useState(false);

  return (
    <section aria-label={map.label} className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <div className="relative isolate h-[380px] overflow-hidden rounded-[24px] border border-gold-line bg-ink-900">
          {!loaded && (
            <div className="absolute inset-0 grid place-items-center">
              <div className="relative h-[86%] aspect-[600/532]">
                {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
                <img
                  src="/images/ne-dots.svg"
                  alt=""
                  width={projection.width}
                  height={projection.height}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 size-full opacity-70"
                />
                <span
                  aria-hidden
                  className="absolute -translate-x-1/2 -translate-y-full text-gold-300 drop-shadow-[0_0_10px_rgba(228,205,150,0.5)]"
                  style={pin}
                >
                  <MapPin size={30} strokeWidth={1.25} fill="rgba(228,205,150,0.18)" />
                </span>
              </div>
              {!show && (
                <button
                  type="button"
                  onClick={() => setShow(true)}
                  className="absolute bottom-6 left-1/2 inline-flex min-h-11 -translate-x-1/2 items-center gap-2 rounded-full border border-gold-line bg-ink-950/80 px-6 py-3 text-sm font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
                >
                  <MapPin size={16} strokeWidth={1.5} className="text-gold-300" /> {map.button}
                </button>
              )}
            </div>
          )}

          {show && (
            <div
              className={`absolute inset-0 ${loaded ? "[filter:invert(0.9)_hue-rotate(180deg)_saturate(0.4)_brightness(0.9)]" : ""}`}
            >
              <iframe
                src={embedUrl}
                title={map.iframeTitle}
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                onLoad={() => setLoaded(true)}
                className={`size-full border-0 transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
              />
            </div>
          )}

          {show && (
            <a
              href={mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute right-4 bottom-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-gold-line bg-ink-950/85 px-5 py-2.5 text-sm font-semibold text-text-hi transition-colors duration-300 hover:border-gold-500/40"
            >
              {map.external} <ArrowUpRight size={16} strokeWidth={1.5} />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

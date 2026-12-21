"use client";

import { useRef } from "react";
import * as m from "motion/react-m";
import { useInView, useReducedMotion, type Variants } from "motion/react";
import { coverageCities, whyUs, type CoverageCity } from "@/content/site";
import projection from "@/content/ne-map.json";
import { EASE_ASCENT } from "@/lib/motion";

/** Marker position in % of the map box, from the projection `pnpm map` wrote. */
function place({ lat, lon }: CoverageCity) {
  const x =
    ((lon - projection.lonMin) * projection.cosLat * projection.scale) /
    projection.width;
  const y = ((projection.latMax - lat) * projection.scale) / projection.height;
  return { left: `${(x * 100).toFixed(2)}%`, top: `${(y * 100).toFixed(2)}%` };
}

/** Label next to its dot (no leader line). */
const LABEL_POSITION: Record<CoverageCity["label"], string> = {
  right: "left-full top-1/2 ml-2.5 -translate-y-1/2",
  left: "right-full top-1/2 mr-2.5 -translate-y-1/2",
  top: "bottom-full left-1/2 mb-2.5 -translate-x-1/2",
  "top-right": "bottom-full left-1 mb-3.5",
  bottom: "top-full left-1/2 mt-2.5 -translate-x-1/2",
};

/** Label at the end of a leader line: anchored on that side of the end point. */
const LEADER_ANCHOR: Record<CoverageCity["label"], string> = {
  right: "translate-x-1 -translate-y-1/2",
  left: "-translate-x-[calc(100%+4px)] -translate-y-1/2",
  top: "-translate-x-1/2 -translate-y-[calc(100%+4px)]",
  "top-right": "translate-x-1 -translate-y-[calc(100%+4px)]",
  bottom: "-translate-x-1/2 translate-y-1",
};

/** The leader starts 4px out from the dot's centre (just past its edge). */
function leaderStart({ dx, dy }: { dx: number; dy: number }) {
  const len = Math.hypot(dx, dy);
  return { x: (dx / len) * 4, y: (dy / len) * 4 };
}

function Pulse({
  playing,
  className,
}: {
  playing: boolean;
  className: string;
}) {
  return (
    <span
      aria-hidden
      data-playing={playing ? "" : undefined}
      className={`ne-pulse absolute -translate-1/2 rounded-full border border-gold-300/70 ${className}`}
    />
  );
}

/**
 * Card A visual: the pre-built dotted map (public/images/ne-dots.svg, no map data
 * at runtime) with city markers, and a small legend. On enter the map fades in,
 * then the markers pop in one after another (0.08s). Silchar's ring (and the
 * legend's) pulses (CSS, 2.4s) only while the map is on screen, never with
 * reduced motion. Crowded Barak Valley towns get leader lines.
 *
 * `mapClassName` / `legendClassName` place the two parts inside the card.
 */
export function CoverageMap({
  mapClassName,
  legendClassName,
}: {
  mapClassName?: string;
  legendClassName?: string;
}) {
  const reduced = useReducedMotion() ?? false;
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useInView(ref, { amount: 0.1 });
  const playing = onScreen && !reduced;
  const { legend } = whyUs.doorstep;

  const mapVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: reduced
        ? { duration: 0 }
        : {
            duration: 0.7,
            ease: EASE_ASCENT,
            when: "beforeChildren",
            staggerChildren: 0.08,
          },
    },
  };
  const markerVariants: Variants = {
    hidden: { opacity: 0, scale: 0.4 },
    show: {
      opacity: 1,
      scale: 1,
      transition: reduced
        ? { duration: 0 }
        : { duration: 0.35, ease: EASE_ASCENT },
    },
  };

  return (
    <>
      <div ref={ref} className={`[container-type:size] ${mapClassName ?? ""}`}>
        <m.div
          className="absolute top-1/2 left-1/2 aspect-[600/532] w-[min(100cqw,calc(100cqh*600/532))] -translate-1/2"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={mapVariants}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- static SVG, no optimisation needed */}
          <img
            src="/images/ne-dots.svg"
            alt=""
            width={projection.width}
            height={projection.height}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full"
          />
          <ul aria-label="Cities we cover">
            {coverageCities.map((city) => {
              const start = city.leader ? leaderStart(city.leader) : null;
              return (
                <m.li
                  key={city.name}
                  data-city={city.name}
                  variants={markerVariants}
                  className="absolute"
                  style={place(city)}
                >
                  <span
                    aria-hidden
                    data-dot
                    className={`absolute -translate-1/2 rounded-full bg-[image:var(--gold-grad)] ${
                      city.main
                        ? "size-2.5 shadow-[0_0_12px_rgba(228,205,150,0.6)]"
                        : "size-1.5"
                    }`}
                  />
                  {city.main && <Pulse playing={playing} className="size-6" />}
                  {city.leader && start && (
                    <svg
                      aria-hidden
                      className="absolute top-0 left-0 size-px overflow-visible"
                    >
                      <line
                        x1={start.x}
                        y1={start.y}
                        x2={city.leader.dx}
                        y2={city.leader.dy}
                        stroke="#E4CD96"
                        strokeOpacity={0.6}
                        strokeWidth={1}
                      />
                    </svg>
                  )}
                  <span
                    data-label
                    className={`absolute font-mono text-[10px] leading-none tracking-[0.08em] whitespace-nowrap uppercase ${
                      city.main ? "font-semibold text-gold-100" : "text-text-md"
                    } ${city.leader ? LEADER_ANCHOR[city.label] : LABEL_POSITION[city.label]}`}
                    style={
                      city.leader
                        ? { left: city.leader.dx, top: city.leader.dy }
                        : undefined
                    }
                  >
                    {city.name}
                  </span>
                </m.li>
              );
            })}
          </ul>
        </m.div>
      </div>

      <ul
        aria-label="Map key"
        className={`flex flex-col gap-2 font-mono text-[10px] leading-none tracking-[0.12em] text-text-md ${legendClassName ?? ""}`}
      >
        <li className="flex items-center gap-2.5">
          <span aria-hidden className="relative size-2.5">
            <span className="absolute inset-0 rounded-full bg-[image:var(--gold-grad)]" />
            <Pulse playing={playing} className="top-1/2 left-1/2 size-5" />
          </span>
          <span className="text-gold-100">{legend.main}</span>
        </li>
        <li className="flex items-center gap-2.5">
          <span aria-hidden className="grid size-2.5 place-items-center">
            <span className="size-1.5 rounded-full bg-[image:var(--gold-grad)]" />
          </span>
          {legend.other}
        </li>
      </ul>
    </>
  );
}

import type { SVGProps } from "react";

export type LoanIconName = "house" | "building-key" | "shop" | "person" | "car" | "arrows";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

/** Thin line loan icons (1.5px stroke, round caps) in the rhino's line style. */
const paths: Record<LoanIconName, React.ReactNode> = {
  house: (
    <>
      <path d="M3.5 11 12 4l8.5 7" />
      <path d="M5.5 9.5V20h13V9.5" />
      <path d="M10 20v-5h4v5" />
    </>
  ),
  "building-key": (
    <>
      <path d="M2.5 20.5h19" />
      <path d="M4 20.5V4h8.5v16.5" />
      <path d="M7 7.5h2.5M7 11h2.5M7 14.5h2.5" />
      <circle cx="17.5" cy="10.5" r="2.5" />
      <path d="M17.5 13v7.5M17.5 16.5h2M17.5 18.75h1.5" />
    </>
  ),
  shop: (
    <>
      <path d="M3.5 9 5 4.5h14L20.5 9" />
      <path d="M3.5 9a2.12 2.12 0 0 0 4.25 0 2.12 2.12 0 0 0 4.25 0 2.12 2.12 0 0 0 4.25 0 2.12 2.12 0 0 0 4.25 0" />
      <path d="M5 11.5V20h14v-8.5" />
      <path d="M10 20v-4.5h4V20" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.5" />
      <path d="M5 20.5c0-3.75 3.13-6.5 7-6.5s7 2.75 7 6.5" />
    </>
  ),
  car: (
    <>
      <path d="M5 16.5H3.5V13l1.8-4.2c.2-.5.7-.8 1.2-.8h11c.5 0 1 .3 1.2.8L20.5 13v3.5H19" />
      <path d="M3.5 13h17M9 16.5h6" />
      <circle cx="7" cy="16.5" r="2" />
      <circle cx="17" cy="16.5" r="2" />
    </>
  ),
  arrows: (
    <>
      <path d="M4 8.5h15.5L16 5" />
      <path d="M20 15.5H4.5L8 19" />
    </>
  ),
};

export function LoanIcon({ name, size = 22, ...props }: IconProps & { name: LoanIconName }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      {...props}
    >
      {paths[name]}
    </svg>
  );
}

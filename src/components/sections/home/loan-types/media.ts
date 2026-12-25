import type { LoanCardMedia } from "./LoanCard";

/**
 * Photo (from `pnpm images`), line icon and photo position for each card, by card
 * id: the eight loan slugs, balance transfer and the two existing-loan takeover cards.
 */
export const LOAN_MEDIA: Record<string, LoanCardMedia> = {
  "home-loan": { image: "loan-home", icon: "house", position: "center 60%" },
  "loan-against-property": {
    image: "loan-property",
    icon: "building-key",
    position: "center 55%",
  },
  "business-loan": {
    image: "loan-business",
    icon: "shop",
    position: "center 0%",
  },
  "personal-loan": {
    image: "loan-personal",
    icon: "person",
    position: "center 0%",
  },
  "car-loan": { image: "loan-car", icon: "car", position: "center 55%" },
  "vehicle-refinance": {
    image: "loan-refinance",
    icon: "car-refresh",
    position: "center 55%",
  },
  "education-loan": {
    image: "loan-education",
    icon: "graduation-cap",
    position: "center 0%",
  },
  "construction-equipment-loan": {
    image: "loan-construction",
    icon: "excavator",
    position: "center 35%",
  },
  "balance-transfer": {
    image: "loan-transfer",
    icon: "arrows-curved",
    position: "center 55%",
  },
  "home-loan-takeover": {
    image: "loan-takeover-home",
    icon: "arrows",
    position: "center 25%",
  },
  "lap-takeover": {
    image: "loan-takeover-lap",
    icon: "arrows",
    position: "center 35%",
  },
};

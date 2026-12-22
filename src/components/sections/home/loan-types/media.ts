import type { LoanCardMedia } from "./LoanCard";

/** Photo (from `pnpm images`), line icon and photo position for each loan type, by slug. */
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
  "balance-transfer": {
    image: "loan-transfer",
    icon: "arrows",
    position: "center 55%",
  },
};

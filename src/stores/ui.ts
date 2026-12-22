import { create } from "zustand";

/** Values another part of the page hands to the enquiry form (e.g. the EMI calculator). */
export type EnquiryPrefill = { loan: string; amount: number; at: number };

type UiState = {
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  enquiryPrefill: EnquiryPrefill | null;
  setEnquiryPrefill: (prefill: Omit<EnquiryPrefill, "at">) => void;
};

export const useUiStore = create<UiState>((set) => ({
  menuOpen: false,
  setMenuOpen: (menuOpen) => set({ menuOpen }),
  enquiryPrefill: null,
  setEnquiryPrefill: (prefill) =>
    set({ enquiryPrefill: { ...prefill, at: Date.now() } }),
}));

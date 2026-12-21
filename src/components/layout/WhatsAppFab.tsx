import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "./WhatsAppLink";

/** Floating WhatsApp button on mobile (PRD F5). Desktop uses the header button. */
export function WhatsAppFab() {
  return (
    <WhatsAppLink
      aria-label="Talk on WhatsApp"
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 inline-flex size-14 items-center justify-center rounded-full border border-gold-line bg-ink-850 text-gold-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] lg:hidden"
    >
      <WhatsAppIcon size={24} />
    </WhatsAppLink>
  );
}

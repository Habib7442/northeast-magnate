import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";

/** Public site shell: header, footer, mobile WhatsApp button. (/track gets its own layout.) */
export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main"
        className="label fixed top-3 left-3 z-[110] -translate-y-20 rounded-full bg-gold-300 px-4 py-3 text-ink-950 focus:translate-y-0"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}

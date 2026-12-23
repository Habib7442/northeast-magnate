import Link from "next/link";
import { cacheLife } from "next/cache";
import { brand, contact, footer, loanName, loanTypes } from "@/content/site";
import { telHref } from "@/lib/whatsapp";
import { Logo } from "@/components/brand/Logo";
import { LiveClock } from "@/components/brand/LiveClock";
import { Placeholder } from "@/components/ui/Placeholder";
import { WhatsAppLink } from "./WhatsAppLink";

async function getCurrentYear(): Promise<number> {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}

function ColumnTitle({ children }: { children: string }) {
  return <h2 className="label mb-5 text-text-lo">{children}</h2>;
}

const linkCls = "link-underline text-text-md transition-colors hover:text-text-hi";

export async function Footer() {
  const year = await getCurrentYear();
  const tel = telHref(contact.phone);

  return (
    <footer className="relative border-t border-gold-line bg-ink-950 pt-20 pb-28 lg:pb-10">
      <div className="site-container">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo showTagline />
            <p className="mt-6 max-w-[34ch] body-s text-text-md">{footer.shortLine}</p>
          </div>

          <nav aria-label="Loans" className="lg:col-span-3 lg:col-start-5">
            <ColumnTitle>Loans</ColumnTitle>
            <ul className="space-y-3 body-s">
              {loanTypes.map((loan) => (
                <li key={loan.slug}>
                  <Link href={`/loans/${loan.slug}`} className={linkCls}>
                    {loanName(loan)}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={footer.columns.loansExtra.href} className={linkCls}>
                  {footer.columns.loansExtra.label}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Company" className="lg:col-span-2">
            <ColumnTitle>Company</ColumnTitle>
            <ul className="space-y-3 body-s">
              {footer.columns.company.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <ColumnTitle>Contact</ColumnTitle>
            <ul className="space-y-3 body-s">
              <li>
                {tel ? (
                  <a href={tel} className={linkCls}>
                    {contact.phone}
                  </a>
                ) : (
                  <Placeholder value={contact.phone} />
                )}
              </li>
              <li>
                <WhatsAppLink className={linkCls}>WhatsApp</WhatsAppLink>
              </li>
              <li>
                <Placeholder value={contact.email} />
              </li>
              <li>
                <address className="not-italic">
                  <Placeholder value={contact.address} />
                </address>
              </li>
              <li className="text-text-lo">
                <Placeholder value={contact.hours} />
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-gold-line pt-8">
          <p className="max-w-[90ch] body-s text-text-lo">{footer.disclosure}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 body-s">
            {footer.legal.map((item) => (
              <li key={item.label}>
                <Link href={item.href} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-gold-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-text-lo">
            © {year > brand.since ? `${brand.since}–${year}` : brand.since} {brand.name}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <p className="label whitespace-nowrap text-text-lo">{footer.locationLine}</p>
            <LiveClock className="text-text-lo" />
          </div>
        </div>
      </div>
    </footer>
  );
}

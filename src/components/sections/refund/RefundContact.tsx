import Link from "next/link";
import type { ReactNode } from "react";
import { isPlaceholder, refundPolicyPage } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/lib/whatsapp";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Placeholder } from "@/components/ui/Placeholder";

const { contact, whatsappPrefill } = refundPolicyPage;
const LINK = "link-gold inline-flex min-h-11 items-center break-all text-gold-300";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-b border-gold-line py-3 sm:grid sm:grid-cols-[180px_1fr] sm:items-center sm:gap-6">
      <dt className="label text-[11px] text-text-lo">{label}</dt>
      <dd className="text-text-hi">{children}</dd>
    </div>
  );
}

function EmailLink({ email }: { email: string }) {
  if (isPlaceholder(email)) return <Placeholder value={email} />;
  return (
    <a href={`mailto:${email}`} className={LINK}>
      {email}
    </a>
  );
}

/** Phone, WhatsApp, email and grievance officer, with links to /grievance and /privacy-policy. */
export function RefundContact({ settings }: { settings: SiteSettings }) {
  const tel = telHref(settings.phone);
  const officer = settings.grievanceOfficer;

  return (
    <div>
      <dl className="border-t border-gold-line">
        <Row label={contact.call}>
          {tel ? (
            <a href={tel} className={LINK}>
              {settings.phone}
            </a>
          ) : (
            <Placeholder value={settings.phone} />
          )}
        </Row>
        <Row label={contact.whatsapp}>
          <WhatsAppLink number={settings.whatsapp} prefill={whatsappPrefill} className={LINK}>
            {settings.whatsapp}
          </WhatsAppLink>
        </Row>
        <Row label={contact.email}>
          <EmailLink email={settings.email} />
        </Row>
        <Row label={contact.grievance}>
          <span className="flex flex-col items-start gap-1 py-2">
            <Placeholder value={officer.name} />
            <EmailLink email={officer.email} />
          </span>
        </Row>
      </dl>
      <div className="mt-5 flex flex-wrap gap-x-8">
        {[contact.link, contact.privacyLink].map((link) => (
          <Link key={link.href} href={link.href} className="link-gold inline-flex min-h-11 items-center gap-1.5 text-gold-300">
            {link.label} <span aria-hidden>→</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

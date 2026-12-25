import type { ReactNode } from "react";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { contactRowLabels as labels, isPlaceholder } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/brand/icons";
import { WhatsAppLink } from "@/components/layout/WhatsAppLink";
import { Placeholder } from "@/components/ui/Placeholder";

const ROW =
  "group flex min-h-[76px] items-center gap-3 rounded-[16px] border border-gold-line bg-ink-900 px-4 py-3.5 sm:gap-4 sm:px-5";
const ROW_LINK = `${ROW} transition-colors duration-300 hover:border-gold-500/40`;

function RowContent({ icon, label, value, link }: { icon: ReactNode; label: string; value: string; link: boolean }) {
  return (
    <>
      <span
        aria-hidden
        className="grid size-11 shrink-0 place-items-center rounded-full border border-gold-line text-gold-300"
      >
        {icon}
      </span>
      <span className="min-w-0 flex-1 leading-snug">
        <span className="block text-[13px] text-text-md">{label}</span>
        <span className="mt-0.5 block text-[1rem] font-semibold break-words text-text-hi sm:text-[1.0625rem]">
          <Placeholder value={value} />
        </span>
      </span>
      {link && (
        <ArrowUpRight
          aria-hidden
          size={18}
          strokeWidth={1.5}
          className="shrink-0 text-text-lo max-sm:hidden transition-colors duration-300 group-hover:text-gold-300"
        />
      )}
    </>
  );
}

/**
 * Phone, WhatsApp and email (and the office address with `showAddress`) as large
 * rows: the whole row is the tap target.
 */
export function ContactRows({
  settings,
  whatsappPrefill,
  showAddress = false,
}: {
  settings: SiteSettings;
  whatsappPrefill: string;
  showAddress?: boolean;
}) {
  const tel = telHref(settings.phone);
  const mail = isPlaceholder(settings.email) ? null : `mailto:${settings.email}`;
  const phoneRow = <RowContent icon={<Phone size={18} strokeWidth={1.5} />} label={labels.call} value={settings.phone} link={Boolean(tel)} />;
  const mailRow = <RowContent icon={<Mail size={18} strokeWidth={1.5} />} label={labels.email} value={settings.email} link={Boolean(mail)} />;

  return (
    <ul className="space-y-3">
      <li>
        {tel ? (
          <a href={tel} className={ROW_LINK}>
            {phoneRow}
          </a>
        ) : (
          <div className={ROW}>{phoneRow}</div>
        )}
      </li>
      <li>
        <WhatsAppLink number={settings.whatsapp} prefill={whatsappPrefill} className={ROW_LINK}>
          <RowContent icon={<WhatsAppIcon />} label={labels.whatsapp} value={settings.whatsapp} link />
        </WhatsAppLink>
      </li>
      <li>
        {mail ? (
          <a href={mail} className={ROW_LINK}>
            {mailRow}
          </a>
        ) : (
          <div className={ROW}>{mailRow}</div>
        )}
      </li>
      {showAddress && (
        <li>
          <a href={settings.mapUrl} target="_blank" rel="noopener noreferrer" className={ROW_LINK}>
            <RowContent icon={<MapPin size={18} strokeWidth={1.5} />} label={labels.address} value={settings.address} link />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      )}
    </ul>
  );
}

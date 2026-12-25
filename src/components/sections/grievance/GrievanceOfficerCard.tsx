import type { ReactNode } from "react";
import { grievancePage, isPlaceholder } from "@/content/site";
import type { SiteSettings } from "@/lib/settings";
import { telHref } from "@/lib/whatsapp";
import { Placeholder } from "@/components/ui/Placeholder";

const { officer: labels } = grievancePage;
const LINK = "link-gold inline-flex min-h-11 items-center break-all text-gold-300";

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="border-t border-gold-line py-3 sm:grid sm:grid-cols-[150px_1fr] sm:items-center sm:gap-6">
      <dt className="text-[14px] text-text-md">{label}</dt>
      <dd className="min-w-0 break-words text-text-hi">{children}</dd>
    </div>
  );
}

/**
 * The grievance officer's details, in a highlighted panel. `contactOnly` leaves out
 * the office address and hours (/privacy-policy).
 */
export function GrievanceOfficerCard({
  settings,
  contactOnly = false,
}: {
  settings: SiteSettings;
  contactOnly?: boolean;
}) {
  const { name, email, phone } = settings.grievanceOfficer;
  const tel = telHref(phone);

  return (
    <div className="relative isolate overflow-hidden rounded-[24px] border border-gold-300/40 bg-[rgba(16,16,19,0.6)] p-5 shadow-[inset_0_1px_0_rgba(251,245,228,0.06)] sm:p-8">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_0%,rgba(228,205,150,0.10),transparent)]"
      />
      <dl>
        <div className="pb-5">
          <dt className="text-[14px] text-text-md">{labels.name}</dt>
          <dd className="mt-1 font-serif text-[1.5rem] leading-[1.25] break-words text-text-hi md:text-[1.75rem]">
            <Placeholder value={name} />
          </dd>
        </div>
        <Row label={labels.email}>
          {isPlaceholder(email) ? (
            <Placeholder value={email} />
          ) : (
            <a href={`mailto:${email}`} className={LINK}>
              {email}
            </a>
          )}
        </Row>
        <Row label={labels.phone}>
          {tel ? (
            <a href={tel} className={LINK}>
              {phone}
            </a>
          ) : (
            <Placeholder value={phone} />
          )}
        </Row>
        {!contactOnly && (
          <>
            <Row label={labels.address}>
              <Placeholder value={settings.address} />
            </Row>
            <Row label={labels.hours}>
              <Placeholder value={settings.hours} />
            </Row>
          </>
        )}
      </dl>
    </div>
  );
}

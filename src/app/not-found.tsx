import { ArrowRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";

export default function NotFound() {
  return (
    <main className="site-container flex min-h-dvh flex-col justify-between py-8">
      <Logo size="inline" />
      <div className="max-w-3xl">
        <SectionLabel>404</SectionLabel>
        <h1 className="mt-6 display-l">
          This page took a <span className="accent">different road.</span>
        </h1>
        <p className="mt-6 max-w-[44ch] body-l">
          The page you were looking for isn&apos;t here. Let&apos;s get you back on track.
        </p>
        <div className="mt-10">
          <ButtonLink href="/">
            Back to home <ArrowRight size={18} strokeWidth={1.5} />
          </ButtonLink>
        </div>
      </div>
      <p className="label text-text-lo">Northeast Magnate · We Serve Mankind</p>
    </main>
  );
}

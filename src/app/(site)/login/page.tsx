import type { Metadata } from "next";
import { loginPage } from "@/content/site";
import { HeroIntro, HeroItem } from "@/components/sections/home/hero/HeroIntro";
import { LoginCards } from "@/components/sections/login/LoginCards";
import { PolicyText } from "@/components/sections/shared/PolicyLayout";
import { PageHeroBeam } from "@/components/sections/shared/PageHeroBeam";

export const metadata: Metadata = {
  title: loginPage.seo.title,
  description: loginPage.seo.description,
  alternates: { canonical: "/login" },
  robots: { index: false, follow: true },
};

/**
 * Login chooser: customers go to Track my loan; employees and admins go to the
 * separate staff panel. Centred, hero-style, with the soft top light beam.
 */
export default function LoginPage() {
  const { title } = loginPage;

  return (
    <section
      aria-labelledby="login-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-ink-950 pt-[calc(var(--header-h)+clamp(40px,7vh,80px))] pb-[clamp(64px,10vh,120px)]"
    >
      <PageHeroBeam />

      <HeroIntro className="site-container flex flex-col items-center text-center">
        <h1 id="login-title" className="display-l text-text-hi">
          <HeroItem as="span" className="block">
            {title.before} <span className="accent">{title.accent}</span>
          </HeroItem>
        </h1>
        <HeroItem as="p" className="mt-5 max-w-[46ch] body-l text-text-md">
          {loginPage.sub}
        </HeroItem>

        <LoginCards />

        <HeroItem as="p" className="mt-8 max-w-[60ch] text-[14px] leading-relaxed text-text-lo">
          {loginPage.note}
        </HeroItem>
        <HeroItem as="p" className="mt-3 text-[14px] leading-relaxed text-text-md">
          <PolicyText text={loginPage.agree.text} links={loginPage.agree.links} />
        </HeroItem>
      </HeroIntro>
    </section>
  );
}

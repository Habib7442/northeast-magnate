import { LockKeyhole, MapPin, MessageSquareText, Scale, type LucideIcon } from "lucide-react";
import { aboutPage, type AboutValueIcon } from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { Card } from "@/components/sections/home/why-us/WhyUs";

const ICONS: Record<AboutValueIcon, LucideIcon> = {
  honesty: Scale,
  words: MessageSquareText,
  visit: MapPin,
  privacy: LockKeyhole,
};

/** About: four values in a 2×2 bento (stacked on phones), the home bento's card and hover glow. */
export function Values() {
  const { values } = aboutPage;

  return (
    <section aria-labelledby="values-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{values.label}</SectionLabel>
          <h2 id="values-title" className="sr-only">
            {values.title}
          </h2>
        </Reveal>
        <RevealStagger as="ul" className="mt-8 grid gap-5 md:mt-10 md:grid-cols-2" itemClassName="flex">
          {values.items.map((item) => {
            const Icon = ICONS[item.icon];
            return (
              <Card key={item.title} className="flex w-full flex-col">
                <span
                  aria-hidden
                  className="grid size-11 place-items-center rounded-full border border-gold-line text-gold-300"
                >
                  <Icon size={20} strokeWidth={1.25} />
                </span>
                <h3 className="mt-10 display-s text-text-hi">{item.title}</h3>
                <p className="mt-2.5 max-w-[42ch] text-text-md">{item.line}</p>
              </Card>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}

import { aboutPage } from "@/content/site";
import { Reveal } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

/** About: the founder story (serif, display-s), with three mono facts beside it on desktop. */
export function OurStory() {
  const { story } = aboutPage;

  return (
    <section aria-labelledby="story-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{story.label}</SectionLabel>
          <h2 id="story-title" className="sr-only">
            Our story
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-10 md:mt-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-8">
            <p className="max-w-[60ch] display-s text-text-hi">
              <Placeholder value={story.text} />
            </p>
          </Reveal>
          <Reveal className="lg:col-span-3 lg:col-start-10">
            <dl className="grid gap-4 border-t border-gold-line pt-6 font-mono text-[12px] tracking-[0.12em] lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              {story.facts.map((fact) => (
                <div key={fact.label} className="flex flex-wrap gap-x-2">
                  <dt className="text-text-lo">{fact.label} ·</dt>
                  <dd className="text-gold-100">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

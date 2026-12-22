import { aboutPage, flags, type TeamMember } from "@/content/site";
import { Reveal, RevealStagger } from "@/components/motion/Reveal";
import { Placeholder } from "@/components/ui/Placeholder";
import { SectionLabel } from "@/components/ui/SectionLabel";

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <article className="overflow-hidden rounded-[24px] border border-gold-line bg-ink-900">
      <div className="relative aspect-[4/5] bg-ink-850">
        {member.photo ? (
          <picture>
            <source type="image/avif" srcSet={`/images/${member.photo}.avif`} />
            <img
              src={`/images/${member.photo}.webp`}
              alt=""
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
        ) : (
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(228,205,150,0.1),transparent_70%)]"
          />
        )}
      </div>
      <div className="p-5">
        <h3 className="font-serif text-[1.375rem] leading-[1.2] text-text-hi">
          <Placeholder value={member.name} />
        </h3>
        <p className="label mt-2 text-[11px] text-text-lo">
          <Placeholder value={member.role} />
        </p>
      </div>
    </article>
  );
}

/** About: the team grid. Renders nothing while flags.showTeam is false. */
export function Team() {
  if (!flags.showTeam) return null;
  const { team } = aboutPage;

  return (
    <section aria-labelledby="team-title" className="bg-ink-950 pb-[clamp(80px,12vh,160px)]">
      <div className="site-container">
        <Reveal>
          <SectionLabel>{team.label}</SectionLabel>
          <h2 id="team-title" className="mt-6 display-m text-text-hi">
            {team.title.before} <span className="accent">{team.title.accent}</span>
          </h2>
        </Reveal>
        <RevealStagger as="ul" className="mt-10 grid gap-5 sm:grid-cols-2 md:mt-12 lg:grid-cols-3">
          {team.members.map((member, i) => (
            <MemberCard key={i} member={member} />
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}

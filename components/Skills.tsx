import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { skillGroups } from "@/data/portfolio";

// Modern bento-style glass skill cards grouped by area.
export default function Skills() {
  return (
    <section id="skills" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          number="02"
          eyebrow="My Skills"
          title="Frontend, backend, mobile, desktop and AI"
          ghost="SKILLS"
          description="A modern, up-to-date stack for the full product: interface, server, database, mobile app and smart AI features."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={index * 90} className={index === 0 ? "lg:col-span-2" : ""}>
              <article className="glass spotlight lift h-full rounded-[1.8rem] p-7">
                <div className="flex items-start justify-between gap-4">
                  <span className="icon-tile grid h-14 w-14 place-items-center rounded-2xl">
                    <Icon name={group.icon} size={26} />
                  </span>
                  <span className="pill rounded-full px-3 py-1 text-xs font-bold">
                    {group.skills.length} skills
                  </span>
                </div>
                <h3 className="mt-6 text-2xl font-extrabold">{group.title}</h3>
                <p className="mt-2 leading-7 text-[var(--muted)]">{group.description}</p>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill.name}
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600/15 to-purple-600/15 py-2 pl-4 pr-2.5 text-sm font-bold text-[var(--text)] ring-1 ring-purple-500/25"
                    >
                      {skill.name}
                      {"version" in skill && skill.version ? (
                        <span className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-2 py-0.5 text-[11px] font-extrabold leading-4 text-white">
                          {skill.version}
                        </span>
                      ) : null}
                      {"note" in skill && skill.note ? (
                        <span className="pr-1.5 text-xs font-semibold text-[var(--muted)]">
                          ({skill.note})
                        </span>
                      ) : null}
                    </span>
                  ))}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

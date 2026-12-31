import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { experience } from "@/data/portfolio";

// Work experience as a gradient timeline with glass cards.
export default function Experience() {
  return (
    <section id="experience" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading number="03" eyebrow="Work Experience" title="Where I have built and delivered" ghost="WORK" />
        <div className="relative ml-3 space-y-7 sm:ml-8">
          <span className="timeline-rail absolute bottom-4 left-0 top-4 w-1 rounded-full" />
          {experience.map((job, index) => (
            <Reveal key={job.role} delay={index * 120}>
              <article className="relative pl-14 sm:pl-20">
                <span className="icon-tile absolute left-0 top-7 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-2xl ring-8 ring-[var(--bg)] sm:h-14 sm:w-14">
                  <Icon name={job.icon} size={24} />
                </span>
                <div className="glass spotlight lift rounded-[1.8rem] p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <h3 className="text-2xl font-extrabold">{job.role}</h3>
                      <p className="mt-1 font-semibold text-purple-500">{job.company}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-2 text-sm font-bold text-white">
                      <Icon name="clock" size={15} />
                      {job.duration}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {job.points.map((point) => (
                      <li key={point} className="flex gap-3 leading-7 text-[var(--muted)]">
                        <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple-500/15 text-purple-500">
                          <Icon name="check" size={14} />
                        </span>
                        {point}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span key={skill} className="pill rounded-full px-3.5 py-1.5 text-xs font-bold">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

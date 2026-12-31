import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { courses, education } from "@/data/portfolio";

type Credential = (typeof education)[number];

// Ticket/pass style credential card with a perforated stub.
function TicketCard({ item, icon }: { item: Credential; icon: string }) {
  return (
    <article className="glass spotlight lift ticket h-full overflow-hidden rounded-[1.7rem]">
      <span className="ticket-notch -left-[11px] bottom-[104px]" />
      <span className="ticket-notch -right-[11px] bottom-[104px]" />
      <div className="p-7 pb-6">
        <div className="flex items-start justify-between gap-4">
          <span className="icon-tile grid h-13 w-13 place-items-center rounded-2xl p-3">
            <Icon name={icon} size={25} />
          </span>
          <span className="rounded-full bg-gradient-to-r from-blue-600 to-purple-600 px-3.5 py-1.5 text-xs font-bold text-white">
            {item.status}
          </span>
        </div>
        <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.2em] text-purple-500">{item.group}</p>
        <h3 className="mt-2 text-2xl font-extrabold leading-tight">{item.title}</h3>
        <p className="mt-2 leading-7 text-[var(--muted)]">{item.detail}</p>
      </div>
      <div className="ticket-stub flex items-end gap-3 px-7 py-5">
        <span className="gradient-text text-5xl font-black leading-none">{item.value}</span>
        <span className="pb-1 font-semibold text-[var(--muted)]">{item.unit}</span>
      </div>
    </article>
  );
}

// Education and courses in a new ticket-card style.
export default function Education() {
  return (
    <section id="education" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading number="06" eyebrow="Education & Courses" title="Learning that backs the work" ghost="EDUCATION" />
        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.title} delay={index * 110}>
              <TicketCard item={item} icon="grad" />
            </Reveal>
          ))}
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-3">
          {courses.map((item, index) => (
            <Reveal key={item.title} delay={index * 110}>
              <TicketCard item={item} icon="award" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

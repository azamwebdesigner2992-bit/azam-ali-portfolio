import Image from "next/image";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { profile, stats } from "@/data/portfolio";

// About section with CV photo, summary and experience stat boxes.
export default function About() {
  return (
    <section id="about" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading number="01" eyebrow="About Me" title="Building complete products, end to end" ghost="ABOUT" />
        <div className="grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative mx-auto max-w-sm">
              <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-blue-600/35 to-purple-600/35 blur-xl" />
              <Image
                src={profile.aboutPhoto}
                alt="Azam Ali professional portrait in a navy blazer"
                width={900}
                height={1125}
                className="relative aspect-[4/5] w-full rounded-[2rem] border border-[var(--border)] object-cover object-top shadow-2xl"
              />
              <div className="glass absolute -bottom-5 left-1/2 w-[88%] -translate-x-1/2 rounded-2xl px-5 py-4 text-center">
                <p className="font-extrabold">{profile.name}</p>
                <p className="text-sm text-[var(--muted)]">{profile.title}</p>
              </div>
            </div>
          </Reveal>

          <div className="pt-4 lg:pt-0">
            <Reveal>
              <p className="text-lg leading-8 text-[var(--muted)]">{profile.about}</p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {profile.languages.map((language) => (
                  <span key={language} className="pill rounded-full px-4 py-2 text-sm font-semibold">
                    {language}
                  </span>
                ))}
                <span className="pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold">
                  <Icon name="pin" size={15} />
                  {profile.location}
                </span>
              </div>
            </Reveal>

            <div className="mt-9 grid gap-4 sm:grid-cols-3">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={index * 110}>
                  <div className="glass spotlight lift relative overflow-hidden rounded-[1.7rem] p-6 text-center">
                    <span className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-blue-600 to-purple-600" />
                    <span className="icon-tile mx-auto grid h-12 w-12 place-items-center rounded-2xl">
                      <Icon name={index === 2 ? "briefcase" : "clock"} size={22} />
                    </span>
                    <p className="gradient-text mt-4 text-5xl font-black">{stat.value}</p>
                    <p className="mt-2 text-sm font-semibold leading-5 text-[var(--muted)]">{stat.label}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { services } from "@/data/portfolio";

const accents = [
  "from-blue-600/25 to-purple-600/10",
  "from-purple-600/25 to-fuchsia-600/10",
  "from-indigo-600/25 to-blue-600/10",
  "from-violet-600/25 to-purple-600/10",
  "from-blue-500/25 to-cyan-500/10",
];

// What I Build: expanding showcase panels on desktop, stacked on mobile.
export default function WhatIBuild() {
  const [open, setOpen] = useState(0);

  return (
    <section id="services" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          number="05"
          eyebrow="What I Build"
          title="Services for jobs and clients"
          ghost="SERVICES"
          description="Tap or hover a panel to open it. Every service can be built as a complete product, not just a design."
        />
        <Reveal>
          <div className="flex flex-col gap-4 lg:h-[430px] lg:flex-row">
            {services.map((service, index) => {
              const isOpen = open === index;
              return (
                <article
                  key={service.title}
                  onMouseEnter={() => setOpen(index)}
                  onFocus={() => setOpen(index)}
                  className={`service-panel glass relative overflow-hidden rounded-[1.8rem] bg-gradient-to-br ${accents[index]} ${
                    isOpen ? "open lg:flex-[3.4]" : "lg:flex-[0.72]"
                  }`}
                >
                  <span className="pointer-events-none absolute -right-2 top-3 text-7xl font-black text-transparent [-webkit-text-stroke:1.5px_rgba(139,92,246,0.4)]">
                    0{index + 1}
                  </span>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(index)}
                    className="relative flex h-full w-full flex-col p-7 text-left"
                  >
                    <span className="icon-tile grid h-14 w-14 shrink-0 place-items-center rounded-2xl">
                      <Icon name={service.icon} size={26} />
                    </span>
                    <span
                      className={`panel-vertical absolute bottom-7 left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-lg font-extrabold lg:block ${
                        isOpen ? "opacity-0" : ""
                      }`}
                    >
                      {service.title}
                    </span>
                    <span className={`panel-body mt-7 block ${isOpen ? "" : "max-lg:hidden"}`}>
                      <span className="block max-w-md text-2xl font-extrabold leading-tight sm:text-3xl">
                        {service.title}
                      </span>
                      <span className="mt-4 block max-w-md leading-7 text-[var(--muted)]">{service.description}</span>
                      <span className="mt-6 flex flex-wrap gap-2">
                        {service.pills.map((pill) => (
                          <span key={pill} className="pill rounded-full px-3.5 py-1.5 text-xs font-bold">
                            {pill}
                          </span>
                        ))}
                      </span>
                      <a
                        href="#contact"
                        onClick={(event) => event.stopPropagation()}
                        className="btn-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold"
                      >
                        Start a Project
                        <Icon name="arrow" size={16} />
                      </a>
                    </span>
                    {!isOpen && (
                      <span className="mt-5 block text-xl font-extrabold lg:hidden">{service.title}</span>
                    )}
                  </button>
                </article>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

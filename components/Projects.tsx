"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import Icon from "./Icon";
import { profile, projects } from "@/data/portfolio";

type GalleryImage = { src: string; caption: string };
type Project = (typeof projects)[number];

const arrowClass =
  "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0b1230]/75 text-white ring-1 ring-white/25 backdrop-blur transition hover:bg-purple-600";

// Full-screen screenshot viewer with thumbnails, arrows and keyboard support.
function Lightbox({
  images,
  projectName,
  index,
  setIndex,
  close,
}: {
  images: GalleryImage[];
  projectName: string;
  index: number;
  setIndex: (value: number) => void;
  close: () => void;
}) {
  const current = images[index];
  const multiple = images.length > 1;
  const step = useCallback(
    (direction: number) => setIndex((index + direction + images.length) % images.length),
    [index, images.length, setIndex],
  );

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [close, step]);

  return createPortal(
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-black/90 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={`${projectName} — ${current.caption}`}
      onClick={close}
    >
      <div className="w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
        <div className="relative overflow-hidden rounded-2xl ring-1 ring-purple-500/40">
          <Image
            key={current.src}
            src={current.src}
            alt={`${projectName} — ${current.caption}`}
            width={1600}
            height={1000}
            sizes="90vw"
            className="gallery-fade max-h-[76vh] w-full bg-[#070d2b] object-contain"
          />
          {multiple && (
            <>
              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous screenshot"
                className={`${arrowClass} absolute left-3 top-1/2 -translate-y-1/2`}
              >
                <Icon name="chevron-left" size={20} />
              </button>
              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next screenshot"
                className={`${arrowClass} absolute right-3 top-1/2 -translate-y-1/2`}
              >
                <Icon name="chevron-right" size={20} />
              </button>
            </>
          )}
          <button
            type="button"
            onClick={close}
            aria-label="Close larger view"
            className={`${arrowClass} absolute right-3 top-3`}
          >
            <Icon name="close" size={19} />
          </button>
        </div>
        <p className="mt-4 text-center text-base font-bold text-white">
          {current.caption}
          {multiple && (
            <span className="ml-3 text-sm font-semibold text-white/60">
              {index + 1} / {images.length}
            </span>
          )}
        </p>
        {multiple && (
          <div className="mx-auto mt-3 flex max-w-md justify-center gap-2.5">
            {images.map((image, thumbIndex) => (
              <button
                key={image.src}
                type="button"
                onClick={() => setIndex(thumbIndex)}
                aria-label={`Show screenshot: ${image.caption}`}
                aria-pressed={thumbIndex === index}
                className={`w-20 overflow-hidden rounded-lg ring-2 transition ${
                  thumbIndex === index ? "ring-purple-500" : "opacity-60 ring-transparent hover:opacity-100"
                }`}
              >
                <Image
                  src={image.src}
                  alt=""
                  width={320}
                  height={200}
                  sizes="80px"
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

// Compact orb visual for projects without screenshots (QORVANTA AI).
function OrbVisual() {
  return (
    <div className="glass relative grid aspect-[16/10] place-items-center overflow-hidden">
      <div className="orbit-ring absolute aspect-square w-44" />
      <div className="ai-orb relative grid h-24 w-24 place-items-center rounded-full text-white">
        <Icon name="spark" size={30} />
      </div>
      <div className="absolute bottom-3 flex flex-wrap justify-center gap-1.5 px-3">
        {["Voice", "Memory", "Tasks", "Automation"].map((label) => (
          <span key={label} className="pill rounded-full px-2.5 py-0.5 text-[11px] font-bold">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

// One small project card. Adding a project is just one entry in data/portfolio.ts.
function ProjectCard({ project }: { project: Project }) {
  const [index, setIndex] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const hasImages = project.images.length > 0;

  return (
    <article className="glass spotlight lift flex h-full flex-col overflow-hidden rounded-3xl">
      <div className="relative">
        {hasImages ? (
          <button
            type="button"
            onClick={() => setLightbox(true)}
            className="block w-full cursor-zoom-in"
            aria-label={`View ${project.name} screenshots`}
          >
            <Image
              src={project.images[0].src}
              alt={`${project.name} — ${project.images[0].caption}`}
              width={800}
              height={500}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 360px"
              className={
                project.imageFit === "contain"
                  ? "aspect-[16/10] w-full bg-gradient-to-br from-[#0b1230] via-[#1b1464] to-[#3b1470] object-contain py-2"
                  : "aspect-[16/10] w-full object-cover object-top"
              }
            />
          </button>
        ) : (
          <OrbVisual />
        )}
        {project.badge && (
          <span
            className={`absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#0b1230]/80 px-2.5 py-1 text-[11px] font-extrabold uppercase tracking-wider backdrop-blur ${
              project.badge === "Live"
                ? "text-emerald-400 ring-1 ring-emerald-400/40"
                : "text-purple-300 ring-1 ring-purple-400/40"
            }`}
          >
            {project.badge === "Live" && (
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
            )}
            {project.badge}
          </span>
        )}
        {hasImages && project.images.length > 1 && (
          <span className="absolute bottom-3 right-3 rounded-full bg-[#0b1230]/80 px-2.5 py-1 text-[11px] font-bold text-white ring-1 ring-white/25 backdrop-blur">
            {project.images.length} images
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-purple-500">{project.tag}</p>
        <h3 className="mt-1.5 text-xl font-black leading-snug">{project.name}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-[var(--muted)]">{project.description}</p>

        <ul className="mt-3 space-y-1">
          {project.features.slice(0, 3).map((feature) => (
            <li key={feature} className="flex items-center gap-1.5 text-[13px] font-semibold text-[var(--muted)]">
              <span className="text-purple-500">
                <Icon name="check" size={12} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <span key={tech} className="pill rounded-full px-2.5 py-1 text-[11px] font-bold">
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap gap-2 pt-5">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold"
            >
              {project.liveLabel}
              <Icon name="external" size={14} />
            </a>
          )}
          {hasImages && (
            <button
              type="button"
              onClick={() => setLightbox(true)}
              className="btn-ghost inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-bold"
            >
              View Images
              <span className="text-xs font-extrabold text-purple-500">{project.images.length}</span>
            </button>
          )}
        </div>
      </div>

      {lightbox && hasImages && (
        <Lightbox
          images={project.images}
          projectName={project.name}
          index={index}
          setIndex={setIndex}
          close={() => setLightbox(false)}
        />
      )}
    </article>
  );
}

// Compact projects grid: small cards so many projects can be added.
const filters = ["All", "Web", "Mobile", "AI"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = filter === "All" ? projects : projects.filter((project) => project.category === filter);
  return (
    <section id="projects" className="relative scroll-mt-32 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <SectionHeading
          number="04"
          eyebrow="My Projects"
          title="Real products I have built"
          ghost="PROJECTS"
          description="Real builds: an institute management system, live websites, mobile apps and a desktop AI assistant — 28 projects in total."
        />
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {filters.map((item) => {
            const count = item === "All" ? projects.length : projects.filter((p) => p.category === item).length;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setFilter(item)}
                aria-pressed={filter === item}
                className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                  filter === item ? "btn-primary" : "btn-ghost"
                }`}
              >
                {item} <span className="text-xs font-extrabold opacity-80">{count}</span>
              </button>
            );
          })}
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((project, index) => (
            <Reveal key={project.name} delay={(index % 3) * 110} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-9 text-center">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-bold"
          >
            See my GitHub
            <Icon name="arrow" size={17} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

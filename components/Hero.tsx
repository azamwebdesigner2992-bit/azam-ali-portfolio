"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import Icon from "./Icon";
import SocialLinks from "./SocialLinks";
import { marqueeSkills, profile, stats } from "@/data/portfolio";

// Floating glass chips around the photo, matching the approved demo:
// icon circle + bold title + small subtitle.
const chips = [
  {
    title: "AI Developer",
    subtitle: "Smart AI features",
    badge: "AI",
    badgeClass: "bg-gradient-to-br from-blue-500 to-purple-600",
    className: "right-0 top-[1%] sm:-right-2 sm:top-[8%] lg:-right-2",
    delay: "0s",
  },
  {
    title: "Next.js 16",
    subtitle: "React 19 frontend",
    badge: "N",
    badgeClass: "bg-slate-950 text-white ring-1 ring-white/25",
    className: "left-0 top-[44%] sm:-left-4 sm:top-[33%] lg:-left-8",
    delay: "0.7s",
  },
  {
    title: "React Native",
    subtitle: "Mobile apps",
    badge: "RN",
    badgeClass: "bg-gradient-to-br from-sky-400 to-blue-600",
    className: "bottom-[19%] right-0 sm:-right-2 sm:bottom-[17%] lg:-right-3",
    delay: "1.3s",
  },
  {
    title: "Node.js",
    subtitle: "Express backend",
    badge: "JS",
    badgeClass: "bg-gradient-to-br from-green-400 to-green-600",
    className: "bottom-[1%] left-[2%] lg:left-[4%]",
    delay: "1.9s",
  },
];

// Hero matching the approved demo screenshot: navy grid environment,
// huge gradient name, typing role, large transparent photo with the
// bottom blurred/faded below the crossed arms, and glass skill chips.
export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    const role = profile.roles[roleIndex];
    let char = 0;
    let deleting = false;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      if (!deleting) {
        char += 1;
        setTyped(role.slice(0, char));
        if (char === role.length) {
          deleting = true;
          timer = setTimeout(tick, 1600);
          return;
        }
        timer = setTimeout(tick, 62);
      } else {
        char -= 1;
        setTyped(role.slice(0, char));
        if (char === 0) {
          setRoleIndex((value) => (value + 1) % profile.roles.length);
          return;
        }
        timer = setTimeout(tick, 34);
      }
    };

    timer = setTimeout(tick, 240);
    return () => clearTimeout(timer);
  }, [roleIndex]);

  return (
    <section id="home" className="hero-env relative overflow-hidden">
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 px-5 pt-28 sm:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:pt-32">
        <div className="relative z-20 pb-2 lg:pb-10">
          <p className="hero-hi text-[clamp(1.9rem,3vw,2.6rem)] font-extrabold leading-none tracking-tight">
            Hi, I&apos;m
          </p>
          <h1 className="hero-name mt-2 text-[clamp(3.4rem,6vw,5.4rem)] font-black leading-[0.98] tracking-tight">
            Azam Ali
          </h1>

          <p
            className="mt-4 min-h-9 text-[clamp(1.15rem,4.5vw,1.9rem)] font-bold leading-tight"
            aria-label={profile.roles.map((role) => `I'm a ${role}`).join(", ")}
          >
            <span className="font-semibold text-slate-400 [html:not(.dark)_&]:text-slate-500">
              I&apos;m a{" "}
            </span>
            <span className="text-[var(--text)]">{typed}</span>
            <span className="ml-1 inline-block h-[0.95em] w-[3px] translate-y-[0.12em] animate-pulse bg-purple-500" />
          </p>

          <p className="mt-4 max-w-[560px] text-base leading-[1.6] text-[var(--muted)] sm:text-lg sm:leading-[1.6]">
            Full stack developer with{" "}
            <strong className="font-bold text-[var(--text)]">
              3+ years of web development
            </strong>{" "}
            and{" "}
            <strong className="font-bold text-[var(--text)]">
              2+ years of WordPress
            </strong>{" "}
            experience. I build complete products end to end — frontend in
            React 19 and Next.js 16, backend APIs in{" "}
            <strong className="font-bold text-[var(--text)]">
              Node.js and Express.js
            </strong>
            , mobile apps in{" "}
            <strong className="font-bold text-[var(--text)]">React Native</strong>
            , and smart{" "}
            <strong className="font-bold text-[var(--text)]">AI features</strong>{" "}
            including AI chatbots.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="btn-primary inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-base font-bold"
            >
              Hire Me
              <Icon name="arrow" size={18} />
            </a>
            <a
              href={profile.cvFile}
              download
              className="btn-ghost inline-flex items-center gap-2.5 rounded-full px-7 py-3 text-base font-bold"
            >
              <Icon name="download" size={18} />
              Download CV
            </a>
          </div>

          <SocialLinks className="mt-6" />

          <p className="mt-6 flex items-center gap-2 text-sm font-medium text-[var(--muted)] sm:text-base">
            <span className="text-purple-400">
              <Icon name="pin" size={18} />
            </span>
            Okara, Punjab, Pakistan — 2 years at FicerTech Software House
          </p>

          <div className="mt-7 grid max-w-[600px] grid-cols-3 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] backdrop-blur-md">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={`px-3 py-4 sm:px-5 ${
                  index > 0 ? "border-l border-[var(--border)]" : ""
                }`}
              >
                <p className="gradient-text text-2xl font-black leading-none sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-[10px] font-semibold leading-4 text-[var(--muted)] sm:text-xs sm:leading-5">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Photo environment: orbit ring + soft half-circle glow behind a
            large transparent cutout, exactly like the demo. */}
        <div className="relative mx-auto w-full max-w-[500px] self-end">
          <div aria-hidden="true" className="hero-half-glow" />
          <div aria-hidden="true" className="hero-orbit" />

          <div className="relative z-10 mx-auto w-[min(440px,92%)]">
            <Image
              src={profile.heroPhoto}
              alt="Azam Ali in a navy suit with tie and glasses, arms crossed"
              width={920}
              height={1210}
              priority
              className="hero-photo relative z-10 block h-auto w-full drop-shadow-[0_30px_44px_rgba(2,6,32,0.45)]"
            />
            {/* Blurred copy that only shows at the very bottom, below the
                crossed arms, so the photo melts into the background. */}
            <Image
              src={profile.heroPhoto}
              alt=""
              aria-hidden="true"
              width={920}
              height={1210}
              className="hero-photo-blur pointer-events-none absolute inset-0 z-20 h-full w-full"
            />
          </div>

          {chips.map((chip) => (
            <span
              key={chip.title}
              className={`hero-chip float-chip absolute z-30 flex items-center gap-2 rounded-full py-1.5 pl-2 pr-3.5 sm:gap-2.5 sm:py-2 sm:pl-2.5 sm:pr-5 ${chip.className}`}
              style={{ animationDelay: chip.delay }}
            >
              <span
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs sm:h-9 sm:w-9 sm:text-sm font-black text-white ${chip.badgeClass}`}
              >
                {chip.badge}
              </span>
              <span className="leading-tight">
                <span className="block whitespace-nowrap text-sm font-bold text-[var(--text)] sm:text-base">
                  {chip.title}
                </span>
                <span className="block whitespace-nowrap text-[10px] font-medium text-[var(--muted)] sm:text-xs">
                  {chip.subtitle}
                </span>
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Straight horizontal skills strip: level band, no tilt. */}
      <div className="relative z-10 mt-10 overflow-hidden pb-2 lg:mt-2">
        <div className="marquee-band overflow-hidden py-3">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                {marqueeSkills.map((skill) => (
                  <span key={`${copy}-${skill}`} className="flex items-center gap-5 px-5 text-[15px] font-bold text-white">
                    {skill}
                    <span className="text-white/70">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

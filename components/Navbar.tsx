"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import Icon from "./Icon";
import { profile } from "@/data/portfolio";

// Navbar links exactly as in the approved demo.
const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// Floating dark glass pill navigation with dark/light toggle,
// active-link pill highlight and mobile menu.
export default function Navbar() {
  const [dark, setDark] = useState(true);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Highlight the nav link of the section currently on screen.
  useEffect(() => {
    const sections = links
      .map((link) => document.querySelector(link.href))
      .filter((section): section is Element => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-38% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("azam-theme", next ? "dark" : "light");
    } catch {
      // Theme still switches for this visit if storage is blocked.
    }
  };

  return (
    <header className="fixed inset-x-0 top-3 z-[60] px-3 sm:px-5">
      <nav className="nav-glass mx-auto flex w-full max-w-6xl items-center justify-between gap-3 rounded-[24px] py-2 pl-3 pr-2.5 sm:pl-4">
        <a href="#home" className="flex shrink-0 items-center gap-2 sm:gap-3" aria-label="Azam Ali home">
          <Logo size={40} />
          <span className="leading-tight">
            <span className="block text-[18px] font-extrabold sm:text-[21px] tracking-tight text-[var(--text)]">
              Azam<span className="gradient-text">Ali</span>
            </span>
            <span className="mt-0.5 block whitespace-nowrap text-[7px] font-bold uppercase tracking-[0.15em] sm:text-[8.5px] sm:tracking-[0.2em] text-[var(--muted)]">
              Web, AI &amp; App Developer
            </span>
          </span>
        </a>

        <div className="hidden items-center gap-1 xl:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`flex items-center gap-2 rounded-full px-3.5 py-2 text-[15px] font-semibold transition ${
                  isActive
                    ? "border border-[var(--border)] bg-white/10 text-[var(--text)] [html:not(.dark)_&]:bg-slate-900/5"
                    : "border border-transparent text-[var(--muted)] hover:text-[var(--text)]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400" aria-hidden="true" />
                )}
              </a>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="btn-ghost grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10"
          >
            <Icon name={dark ? "sun" : "moon"} size={18} />
          </button>
          <a
            href="#contact"
            className="btn-primary hidden items-center whitespace-nowrap rounded-full px-6 py-2.5 text-[15px] font-bold sm:flex"
          >
            Hire Me
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            className="btn-ghost grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 xl:hidden"
          >
            <Icon name={open ? "close" : "menu"} size={18} />
          </button>
        </div>
      </nav>

      {open && (
        <div className="nav-glass mx-auto mt-2.5 w-full max-w-6xl rounded-3xl p-2.5 xl:hidden">
          <div className="grid gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 font-semibold transition hover:bg-purple-500/10 ${
                  active === link.href ? "text-[var(--text)]" : "text-[var(--muted)]"
                }`}
              >
                {link.label}
                {active === link.href && (
                  <span className="h-1.5 w-1.5 rounded-full bg-purple-400" aria-hidden="true" />
                )}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary mt-2 flex items-center justify-center rounded-2xl px-4 py-3 font-bold"
            >
              Hire Me
            </a>
            <a
              href={profile.cvFile}
              download
              className="btn-ghost mt-1 flex items-center justify-center gap-2 rounded-2xl px-4 py-3 font-bold"
            >
              <Icon name="download" size={17} />
              Download CV
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

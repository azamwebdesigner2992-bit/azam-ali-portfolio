import Logo from "./Logo";
import SocialLinks from "./SocialLinks";
import { navLinks, profile } from "@/data/portfolio";

// Footer with logo, quick links and copyright.
export default function Footer() {
  return (
    <footer className="relative border-t border-[var(--border)] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-5 text-center">
        <a href="#home" className="flex items-center gap-3" aria-label="Back to home">
          <Logo size={46} />
          <span className="text-left leading-tight">
            <span className="block text-lg font-extrabold">AzamAli</span>
            <span className="block text-sm text-[var(--muted)]">{profile.title}</span>
          </span>
        </a>
        <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="font-semibold text-[var(--muted)] transition hover:text-[var(--text)]">
              {link.label}
            </a>
          ))}
        </nav>
        <SocialLinks className="justify-center" />
        <p className="text-sm text-[var(--muted)]">
          © 2026 Azam Ali — All rights reserved. Built with Next.js 16, TypeScript and Tailwind CSS v4.
        </p>
      </div>
    </footer>
  );
}

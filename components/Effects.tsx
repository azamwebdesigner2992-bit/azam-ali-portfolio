"use client";

import { useEffect, useState } from "react";
import Icon from "./Icon";

// Scroll progress bar, back-to-top button and card spotlight tracking.
export default function Effects() {
  const [progress, setProgress] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      setShowTop(window.scrollY > 700);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const onMove = (event: MouseEvent) => {
      const card = (event.target as HTMLElement).closest<HTMLElement>(".spotlight");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - rect.left}px`);
      card.style.setProperty("--my", `${event.clientY - rect.top}px`);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[70] h-1 bg-transparent">
        <div
          className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-fuchsia-500"
          style={{ width: `${progress * 100}%` }}
        />
      </div>
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`btn-primary fixed bottom-6 right-6 z-[70] grid h-12 w-12 place-items-center rounded-full transition-all duration-300 ${
          showTop ? "pointer-events-auto opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <Icon name="up" size={20} />
      </button>
    </>
  );
}

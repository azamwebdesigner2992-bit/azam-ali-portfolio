"use client";

import { useEffect, useRef } from "react";

// Fades content in when it scrolls into view. Content stays visible
// if JavaScript or IntersectionObserver is unavailable.
export default function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Only animate elements that start below the viewport, and always
    // reveal after a short fallback so content can never stay hidden.
    if (el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add("armed");
    const fallback = setTimeout(() => el.classList.add("in"), 1600);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("in");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => {
      clearTimeout(fallback);
      observer.disconnect();
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

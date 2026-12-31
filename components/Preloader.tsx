"use client";

import { useEffect, useState } from "react";

// Loading screen shown before entering the portfolio: the AI Orbit logo
// with its orbit ring rotating around the letter A, then a smooth fade
// out that reveals the hero underneath. The page content renders below
// this overlay the whole time, so nothing is blocked from loading.
export default function Preloader() {
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const leaveAt = reduced ? 350 : 1650;
    const removeAt = reduced ? 650 : 2200;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const leaveTimer = window.setTimeout(() => setLeaving(true), leaveAt);
    const removeTimer = window.setTimeout(() => setGone(true), removeAt);
    // Hard safety timeout: the loader can never stay stuck on screen.
    const safetyTimer = window.setTimeout(() => setGone(true), 3200);

    return () => {
      window.clearTimeout(leaveTimer);
      window.clearTimeout(removeTimer);
      window.clearTimeout(safetyTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    if (gone) {
      document.body.style.overflow = "";
    }
  }, [gone]);

  if (gone) return null;

  return (
    <div
      className={`preloader ${leaving ? "preloader-leaving" : ""}`}
      role="status"
      aria-label="Loading Azam Ali portfolio"
    >
      <div className="preloader-inner">
        <svg
          className="preloader-logo"
          viewBox="0 0 180 180"
          role="img"
          aria-label="Azam Ali AI Orbit logo"
        >
          <defs>
            <linearGradient id="preloader-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#7c3aed" />
              <stop offset="0.55" stopColor="#9333ea" />
              <stop offset="1" stopColor="#2563eb" />
            </linearGradient>
            <radialGradient id="preloader-shine" cx="0.32" cy="0.26" r="0.9">
              <stop offset="0" stopColor="#ffffff" stopOpacity="0.35" />
              <stop offset="0.55" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="preloader-orbit-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#60a5fa" />
              <stop offset="0.55" stopColor="#a855f7" />
              <stop offset="1" stopColor="#e879f9" />
            </linearGradient>
          </defs>

          {/* Soft glow behind the badge. */}
          <circle cx="90" cy="90" r="62" fill="url(#preloader-gradient)" opacity="0.28" className="preloader-glow" />

          {/* Logo badge with the letter A. */}
          <circle cx="90" cy="90" r="54" fill="url(#preloader-gradient)" />
          <circle cx="90" cy="90" r="54" fill="url(#preloader-shine)" />
          <path d="M90 60 L113 121 H101 L90 90.5 L79 121 H67 Z" fill="#ffffff" />

          {/* Orbit ring rotating around the A, node dot travelling with it. */}
          <g className="preloader-orbit">
            <ellipse
              cx="90"
              cy="90"
              rx="76"
              ry="30"
              fill="none"
              stroke="url(#preloader-orbit-gradient)"
              strokeWidth="3"
              strokeLinecap="round"
              transform="rotate(-24 90 90)"
            />
            <circle cx="159" cy="59" r="6" fill="#f0abfc" />
            <circle cx="159" cy="59" r="11" fill="#e879f9" opacity="0.28" />
          </g>
        </svg>

        <p className="preloader-name">
          Azam <span className="hero-name">Ali</span>
        </p>
        <p className="preloader-subtitle">WEB, AI &amp; APP DEVELOPER</p>

        <div className="preloader-bar" aria-hidden="true">
          <span />
        </div>
        <p className="preloader-loading">Loading...</p>
      </div>
    </div>
  );
}

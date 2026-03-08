"use client";

import { useEffect, useState } from "react";
import { INSTAGRAM_URL } from "@/lib/constants";

export function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const parallaxY = scrollY * 0.2;

  return (
    <section
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
      style={{
        background:
          "radial-gradient(circle at center, rgba(255,140,0,0.08) 0%, transparent 60%)",
      }}
    >
      {/* Parallax background text – subtle texture, not readable */}
      <span
        className="pointer-events-none absolute inset-0 flex items-center justify-center select-none text-[22rem] font-black leading-none text-white opacity-[0.02] blur-[2px] tracking-[0.1em]"
        style={{ transform: `translateY(${parallaxY}px)` }}
        aria-hidden
      >
        FLEX FACTORY
      </span>

      {/* Glow behind title */}
      <div
        className="absolute inset-0 z-0 flex items-center justify-center opacity-30"
        aria-hidden
      >
        <div
          className="h-64 w-[min(100%,40rem)] bg-hero-glow-gradient blur-3xl sm:h-80"
          style={{ transform: `translateY(${parallaxY * 0.5}px)` }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        {/* Hero title – animated gradient + reveal */}
        <h1 className="opacity-0 animate-hero-title text-6xl font-extrabold tracking-widest sm:text-7xl md:text-8xl lg:text-9xl">
          <span className="inline-block bg-hero-gradient-move bg-[length:200%_200%] bg-clip-text text-transparent animate-gradient-move">
            FLEX FACTORY
          </span>
        </h1>

        <p className="opacity-0 animate-hero-subtitle mt-8 text-xl font-medium text-white sm:text-2xl md:text-3xl">
          Manufacturing the Drip.
        </p>
        <p className="mt-4 text-xs uppercase tracking-widest text-gray-400">
          First Drop · Summer 2026 · Limited Pieces
        </p>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-muted">
          DROP 001 — COMING SOON
        </p>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="opacity-0 animate-hero-cta mt-12 inline-flex rounded-md bg-[#FF6A00] px-8 py-4 text-lg font-semibold text-white shadow-hero-cta-glow transition-all duration-300 hover:scale-105 hover:bg-[#FFC300] hover:text-black focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}

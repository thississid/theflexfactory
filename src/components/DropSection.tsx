"use client";

import { INSTAGRAM_URL } from "@/lib/constants";
import { DropCountdown } from "./DropCountdown";

const FIRST_DROP_ITEMS = ["Sneakers", "Oversized Tees", "Streetwear Essentials"];

export function DropSection() {
  return (
    <section className="relative border-t border-border px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary">
          DROP 001
        </p>
        <h2 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl">
          <span className="bg-gradient-to-r from-primary via-highlight to-secondary bg-clip-text text-transparent">
            FIRST DROP
          </span>
        </h2>
        <p className="mt-8 text-sm font-medium uppercase tracking-widest text-muted">
          Launching in
        </p>
        <div className="mt-6 flex justify-center">
          <DropCountdown />
        </div>
        <ul className="mt-12 flex flex-wrap justify-center gap-4 text-muted sm:gap-8">
          {FIRST_DROP_ITEMS.map((item) => (
            <li key={item} className="text-base sm:text-lg">
              {item}
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-primary">
          Limited Pieces
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-lg bg-secondary px-8 py-4 text-lg font-semibold text-on-secondary shadow-lg shadow-secondary/40 transition hover:bg-secondary-variant hover:shadow-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Follow us on Instagram
        </a>
      </div>
    </section>
  );
}

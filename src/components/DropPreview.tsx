"use client";

const DROP_ITEMS = [
  "Sneakers",
  "Oversized Tees",
  "Streetwear",
  "Caps",
  "Accessories",
] as const;

export function DropPreview() {
  return (
    <section className="border-t border-[#1F1F1F] px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-extrabold uppercase tracking-[0.2em] text-white text-3xl sm:text-4xl md:text-5xl">
          Drop Preview
        </h2>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DROP_ITEMS.map((label) => (
            <div
              key={label}
              className="group rounded-lg border border-border bg-card px-8 py-10 text-center transition-all duration-300 hover:-translate-y-6 hover:border-[#FF6A00] hover:shadow-card-glow focus-within:border-[#FF6A00] focus-within:shadow-card-glow"
            >
              <span className="inline-block bg-clip-text text-lg font-semibold text-white transition duration-300 group-hover:bg-brand-gradient group-hover:text-transparent sm:text-xl">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const CATEGORIES = [
  { emoji: "👟", label: "Sneakers" },
  { emoji: "👕", label: "Oversized Tees" },
  { emoji: "⌚", label: "Watches" },
  { emoji: "🧢", label: "Caps" },
  { emoji: "👖", label: "Streetwear" },
  { emoji: "👜", label: "Wallets" },
] as const;

export function Products() {
  return (
    <section id="products" className="border-t border-border px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center font-display text-3xl font-bold text-primary sm:text-4xl">
          What We Sell
        </h2>
        <p className="mt-2 text-center text-muted">
          Coming soon — drops you won’t want to miss.
        </p>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          {CATEGORIES.map(({ emoji, label }) => (
            <div
              key={label}
              className="flex flex-col items-center justify-center rounded-xl border border-border bg-card p-8 text-center transition hover:border-primary/30 hover:bg-surface"
            >
              <span className="text-4xl" role="img" aria-hidden>
                {emoji}
              </span>
              <span className="mt-3 font-semibold text-on-background">
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

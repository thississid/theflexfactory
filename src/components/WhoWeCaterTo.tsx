const AUDIENCE = [
  "Sneakerheads",
  "Streetwear lovers",
  "College students",
  "Gen-Z fashion",
  "Anyone who wants to flex without breaking the bank",
];

export function WhoWeCaterTo() {
  return (
    <section id="who" className="border-t border-border px-4 py-20 sm:py-24">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-center font-display text-3xl font-bold text-primary sm:text-4xl">
          Who We Cater To
        </h2>
        <p className="mt-4 text-center text-muted">
          Flex Factory is built for:
        </p>
        <ul className="mt-8 space-y-3">
          {AUDIENCE.map((item) => (
            <li
              key={item}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-5 py-3 text-on-background"
            >
              <span className="text-primary">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

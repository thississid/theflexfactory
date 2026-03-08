import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/constants";

export function CTA() {
  return (
    <section className="border-t border-[#1F1F1F] px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-extrabold text-white text-3xl tracking-tight sm:text-4xl md:text-5xl">
          Something Big is Coming
        </h2>
        <p className="mt-6 text-lg text-muted sm:text-xl">
          Follow @{INSTAGRAM_HANDLE}
        </p>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex rounded-md bg-[#FF6A00] px-8 py-4 text-lg font-semibold text-white shadow-btn-glow transition-colors duration-300 hover:bg-[#FFC300] hover:text-black focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background"
        >
          Follow on Instagram
        </a>
      </div>
    </section>
  );
}

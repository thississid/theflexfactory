import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 sm:flex-row">
        <span className="text-sm text-muted">© Flex Factory</span>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-primary transition hover:underline"
        >
          Instagram
        </a>
      </div>
    </footer>
  );
}

import Link from "next/link";
import Image from "next/image";
import { INSTAGRAM_URL, ROUTES } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href={ROUTES.home} className="flex items-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background rounded">
          <Image
            src="/logo.svg"
            alt="Flex Factory"
            width={200}
            height={63}
            className="h-12 w-auto sm:h-14"
            priority
          />
        </Link>
        <div className="flex items-center gap-4">
          {/* Future: Shop, Drops, Cart links */}
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md bg-[#FF6A00] px-4 py-2 text-sm font-medium text-white shadow-btn-glow transition-colors duration-300 hover:bg-[#FFC300] hover:text-black"
          >
            Instagram
          </a>
        </div>
      </nav>
    </header>
  );
}

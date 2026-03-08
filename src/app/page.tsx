import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { DropPreview } from "@/components/DropPreview";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <DropPreview />
      <CTA />
      <Footer />
    </main>
  );
}

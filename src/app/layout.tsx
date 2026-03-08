import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "../app/globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Flex Factory – Manufacturing the Drip",
  description:
    "Streetwear and lifestyle brand. Sneakers, street fashion, accessories. Launching soon.",
  icons: {
    icon: "/logo.svg",
    apple: "/logo.svg",
  },
  openGraph: {
    images: ["/logo.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`min-h-screen ${spaceGrotesk.variable} ${spaceGrotesk.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}

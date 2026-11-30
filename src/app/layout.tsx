import type { Metadata } from "next";
import { Outfit, Russo_One } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const russo = Russo_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-russo",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${brand.name} — ${brand.tagline}`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  openGraph: {
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.subhead,
    images: ["/assets/covers/hero-liftoff.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${russo.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-full bg-[#070b18] text-[#f4f7fb]">{children}</body>
    </html>
  );
}

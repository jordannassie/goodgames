import type { Metadata } from "next";
import { Outfit, Unbounded } from "next/font/google";
import { brand } from "@/config/brand";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const unbounded = Unbounded({
  subsets: ["latin"],
  variable: "--font-unbounded",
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
    images: ["/assets/covers/hero-rocket.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} ${unbounded.variable} h-full antialiased`} data-scroll-behavior="smooth">
      <body className="min-h-full bg-[#07080d] text-[#f4f6fb]">{children}</body>
    </html>
  );
}

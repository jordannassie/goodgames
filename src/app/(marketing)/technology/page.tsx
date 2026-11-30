import type { Metadata } from "next";
import { TechnologySection } from "@/components/home/technology-section";

export const metadata: Metadata = {
  title: "Technology",
  description: "HTML5 games, 3D graphics, and a multi-tenant software platform.",
};

export default function TechnologyPage() {
  return (
    <main className="pt-16">
      <TechnologySection />
    </main>
  );
}

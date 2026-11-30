import { GameCatalog } from "@/components/home/game-catalog";
import { Hero } from "@/components/home/hero";
import { PartnerSection } from "@/components/home/partner-section";
import { TechnologySection } from "@/components/home/technology-section";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <GameCatalog />
      <TechnologySection />
      <PartnerSection />
    </main>
  );
}

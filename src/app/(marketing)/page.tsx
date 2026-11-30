import { GameCatalog } from "@/components/home/game-catalog";
import { PartnerSection } from "@/components/home/partner-section";
import { TechnologySection } from "@/components/home/technology-section";

export default function HomePage() {
  return (
    <main>
      <GameCatalog />
      <TechnologySection />
      <PartnerSection />
    </main>
  );
}

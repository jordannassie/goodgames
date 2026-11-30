import { GameCard } from "@/components/games/game-card";
import { games } from "@/config/games";

export function GameCatalog() {
  return (
    <section id="games" className="mx-auto max-w-[1400px] px-5 py-24 lg:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Original games</p>
          <h2 className="font-display mt-3 max-w-[12ch] text-4xl leading-[0.95] md:text-6xl">
            Ten games. One platform.
          </h2>
        </div>
        <p className="max-w-sm text-sm leading-6 text-white/60">
          Each title has its own art, module, and virtual-credit demonstration. Operators evaluate the software here before a commercial license is discussed.
        </p>
      </div>
      <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 xl:grid-cols-5">
        {games.map((game, index) => (
          <GameCard key={game.slug} game={game} priority={index < 2} />
        ))}
      </div>
    </section>
  );
}

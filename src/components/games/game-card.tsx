import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import type { GameDefinition } from "@/config/games";

export function GameCard({ game, priority = false }: { game: GameDefinition; priority?: boolean }) {
  return (
    <article className="group relative aspect-[3/4] overflow-hidden rounded-[26px] bg-[#12141c] ring-1 ring-white/10">
      <Image
        src={game.cover}
        alt=""
        fill
        priority={priority}
        sizes="(min-width: 1280px) 18vw, (min-width: 768px) 30vw, 50vw"
        className="object-cover transition duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/15 to-black/10" />
      <div className="absolute top-3 left-3">
        <Badge>
          <span className="h-1.5 w-1.5 rounded-full bg-[#3ee0b2]" aria-hidden />
          {game.status === "available" ? "Available" : "Coming soon"}
        </Badge>
      </div>
      <div className="absolute right-3 bottom-3 left-3">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-white/70 uppercase">{game.category}</p>
        <h3 className="font-display mt-1 text-[1.65rem] leading-none">{game.title}</h3>
        <div className="mt-3 flex gap-2">
          <Link
            href={`/demo/${game.slug}`}
            className="inline-flex h-9 items-center rounded-full bg-white px-3 text-xs font-semibold text-black"
          >
            Play Demo
          </Link>
          <Link
            href={`/games/${game.slug}`}
            className="inline-flex h-9 items-center rounded-full bg-black/40 px-3 text-xs font-medium text-white ring-1 ring-white/20 backdrop-blur"
          >
            Details
          </Link>
        </div>
      </div>
    </article>
  );
}

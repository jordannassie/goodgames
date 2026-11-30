import Image from "next/image";
import Link from "next/link";
import { Play } from "lucide-react";
import type { GameDefinition } from "@/config/games";

export function GameCard({ game, priority = false }: { game: GameDefinition; priority?: boolean }) {
  const available = game.status === "available";
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-[#12182b] ring-1 ring-white/10">
      <div className="relative aspect-[4/5]">
        <Image
          src={game.cover}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1280px) 18vw, (min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#070b18] via-[#070b18]/10 to-transparent" />
        <div className="absolute top-2.5 left-2.5">
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-1 text-[10px] font-bold tracking-wide uppercase ${
              available ? "bg-emerald-500 text-white" : "bg-amber-400 text-[#1a1403]"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden />
            {available ? "Available" : "Coming soon"}
          </span>
        </div>
        <div className="absolute inset-x-3 bottom-3">
          <h3 className="font-display text-xl leading-none text-white sm:text-2xl">{game.title}</h3>
          <p className="mt-1 text-[11px] font-medium text-white/70">{game.category}</p>
        </div>
      </div>
      <div className="flex items-center gap-2 p-2.5">
        {available ? (
          <Link
            href={`/demo/${game.slug}`}
            className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-full bg-[#f5c518] text-xs font-bold text-[#1a1403] hover:bg-[#ffd84a]"
          >
            <Play className="h-3.5 w-3.5 fill-current" />
            Play Demo
          </Link>
        ) : (
          <span className="inline-flex h-9 flex-1 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-white/50">
            Coming Soon
          </span>
        )}
        <Link
          href={`/games/${game.slug}`}
          className="inline-flex h-9 items-center rounded-full px-3 text-xs font-semibold text-white/80 ring-1 ring-white/15 hover:bg-white/6"
        >
          Details
        </Link>
      </div>
    </article>
  );
}

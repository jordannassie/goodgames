"use client";

import { ChevronLeft, ChevronRight, Play, Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { GameCard } from "@/components/games/game-card";
import { games, type GameDefinition } from "@/config/games";

const featuredSlugs = ["rocket", "mines", "nitro", "dice", "plinko"];

export function GameCatalog() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [featuredIndex, setFeaturedIndex] = useState(0);
  const categories = useMemo(() => [...new Set(games.map((game) => game.category))], []);
  const featured = games.filter((game) => featuredSlugs.includes(game.slug));
  const banner = featured[featuredIndex] ?? games[0];

  const visible = games.filter((game) => {
    const matchesQuery = `${game.title} ${game.category}`.toLowerCase().includes(query.trim().toLowerCase());
    const matchesFilter =
      filter === "all" ||
      filter === game.category ||
      (filter === "featured" && featuredSlugs.includes(game.slug));
    return matchesQuery && matchesFilter;
  });

  return (
    <section id="games" className="px-3 py-4 sm:px-5 lg:px-6">
      <FeaturedBanner
        game={banner}
        index={featuredIndex}
        count={featured.length}
        onPrevious={() => setFeaturedIndex((index) => (index - 1 + featured.length) % featured.length)}
        onNext={() => setFeaturedIndex((index) => (index + 1) % featured.length)}
        onSelect={setFeaturedIndex}
      />

      <div className="mt-4 flex flex-col gap-3 lg:flex-row">
        <label className="relative min-w-0 flex-1">
          <span className="sr-only">Search games</span>
          <Search className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-white/40" />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search games..."
            className="h-12 w-full rounded-2xl bg-[#10182c] pr-4 pl-11 text-sm ring-1 ring-white/10 outline-none placeholder:text-white/35 focus:ring-[#4cc9ff]"
          />
        </label>
        <label className="sr-only" htmlFor="catalog-filter">
          Filter games
        </label>
        <select
          id="catalog-filter"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          className="h-12 rounded-2xl bg-[#10182c] px-4 text-sm ring-1 ring-white/10 outline-none"
        >
          <option value="all">All Games</option>
          <option value="featured">Featured</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4 flex gap-2 overflow-x-auto pb-1">
        <FilterChip active={filter === "all"} onClick={() => setFilter("all")}>
          Our Games
        </FilterChip>
        <FilterChip active={filter === "featured"} onClick={() => setFilter("featured")}>
          Featured
        </FilterChip>
        {categories.map((category) => (
          <FilterChip key={category} active={filter === category} onClick={() => setFilter(category)}>
            {category}
          </FilterChip>
        ))}
      </div>

      <div className="mt-4 flex items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl tracking-wide sm:text-3xl">Our Games</h2>
          <p className="mt-1 text-sm text-white/55">Original demonstrations for operators. Virtual credits only.</p>
        </div>
        <p className="hidden text-sm text-[#4cc9ff] sm:block">
          {visible.length} {visible.length === 1 ? "title" : "titles"}
        </p>
      </div>

      {visible.length === 0 ? (
        <p className="mt-8 rounded-2xl bg-white/5 px-4 py-8 text-center text-sm text-white/60">
          No games match that search.
        </p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {visible.map((game, index) => (
            <GameCard key={game.slug} game={game} priority={index < 5} />
          ))}
        </div>
      )}
    </section>
  );
}

function FeaturedBanner({
  game,
  index,
  count,
  onPrevious,
  onNext,
  onSelect,
}: {
  game: GameDefinition;
  index: number;
  count: number;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
}) {
  const image = game.slug === "rocket" ? "/assets/covers/hero-liftoff.jpg" : game.cover;
  return (
    <div className="relative min-h-[280px] overflow-hidden rounded-[28px] bg-[#10182c] ring-1 ring-white/10 sm:min-h-[340px]">
      <Image src={image} alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b18] via-[#070b18]/80 to-[#070b18]/15" />
      <div className="relative flex min-h-[280px] flex-col justify-center px-5 py-8 sm:min-h-[340px] sm:px-10">
        <p className="inline-flex w-fit items-center gap-2 rounded-full bg-black/35 px-3 py-1 text-[11px] font-bold tracking-[0.16em] text-[#f5c518] uppercase ring-1 ring-white/10">
          Featured game
        </p>
        <h1 className="font-display mt-4 max-w-[12ch] text-5xl leading-none text-white sm:text-7xl">{game.title}</h1>
        <p className="mt-3 max-w-md text-sm leading-6 text-white/80 sm:text-base">{game.tagline}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href={`/demo/${game.slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#f5c518] px-5 text-sm font-bold text-[#1a1403] hover:bg-[#ffd84a]"
          >
            <Play className="h-4 w-4 fill-current" />
            Play Demo
          </Link>
          <Link
            href={`/games/${game.slug}`}
            className="inline-flex h-11 items-center rounded-full bg-black/30 px-5 text-sm font-semibold text-white ring-1 ring-white/25 backdrop-blur hover:bg-black/45"
          >
            Game Details
          </Link>
        </div>
      </div>
      <button
        type="button"
        onClick={onPrevious}
        aria-label="Previous featured game"
        className="absolute top-1/2 left-3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/15 sm:inline-flex"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        type="button"
        onClick={onNext}
        aria-label="Next featured game"
        className="absolute top-1/2 right-3 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white ring-1 ring-white/15 sm:inline-flex"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-1.5">
        {Array.from({ length: count }, (_, dot) => (
          <button
            key={dot}
            type="button"
            aria-label={`Show featured game ${dot + 1}`}
            onClick={() => onSelect(dot)}
            className={`h-1.5 rounded-full ${dot === index ? "w-6 bg-[#f5c518]" : "w-1.5 bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`h-10 shrink-0 rounded-full px-4 text-sm font-semibold ${
        active ? "bg-[#5b4dff] text-white" : "bg-transparent text-white/70 hover:bg-white/6 hover:text-white"
      }`}
    >
      {children}
    </button>
  );
}

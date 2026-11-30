import { cn } from "@/lib/utils";

const marks: Record<string, string> = {
  rocket: "M6 22 16 6l10 16h-4.2l-5.8-9.2L10.2 22z",
  mines: "M16 4 20 12h8l-6.4 5.2L24 26l-8-4.8L8 26l2.4-8.8L4 12h8z",
  nitro: "M4 18h8l2-4h8l4 4h2v3H4z",
  dice: "M7 7h8v8H7zm10 10h8v8h-8z",
  treasure: "M6 14h20v10H6zm2-4h16l2 4H6z",
  wheel: "M16 5a11 11 0 1 0 0 22 11 11 0 0 0 0-22zm0 4v6m0 2 5 5",
  plinko: "M16 5 6 26h20z",
  tower: "M12 26V10l4-5 4 5v16M9 26h14",
  "jungle-run": "M5 22c4-8 7-8 11 0 3-7 6-8 11-1",
  "gold-rush": "M6 20h20l-2 5H8zm3-8h14l2 8H7z",
};

export function GameMark({ slug, className }: { slug: string; className?: string }) {
  const path = marks[slug] ?? marks.rocket;
  return (
    <svg viewBox="0 0 32 32" className={cn("h-5 w-5", className)} aria-hidden="true">
      <path d={path} fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

import type { MetadataRoute } from "next";
import { games } from "@/config/games";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticRoutes = ["", "/about", "/technology", "/partners", "/contact", "/privacy", "/terms", "/partner/login"].map(
    (path) => ({ url: `${base}${path || "/"}` }),
  );
  const gameRoutes = games.flatMap((game) => [
    { url: `${base}/games/${game.slug}` },
    { url: `${base}/demo/${game.slug}` },
  ]);
  return [...staticRoutes, ...gameRoutes];
}

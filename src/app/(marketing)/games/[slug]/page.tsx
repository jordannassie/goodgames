import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { games, getGame } from "@/config/games";

export function generateStaticParams() {
  return games.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) return { title: "Game" };
  return {
    title: game.title,
    description: game.tagline,
    openGraph: { images: [game.still] },
  };
}

export default function GamePage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<main className="min-h-screen bg-[#07080d]" />}>
      <GameRoute params={params} />
    </Suspense>
  );
}

async function GameRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const game = getGame(slug);
  if (!game) notFound();

  return (
    <main className="mx-auto max-w-[1280px] px-5 pt-28 pb-24 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[32px] bg-black ring-1 ring-white/10">
          <Image
            src={game.cover}
            alt={`${game.title} cover art`}
            fill
            priority
            className="object-cover"
            sizes="(min-width: 1024px) 480px, 100vw"
          />
        </div>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{game.category}</Badge>
            <Badge>{game.status === "available" ? "Available" : "Coming soon"}</Badge>
          </div>
          <h1 className="font-display mt-5 text-5xl leading-[0.95] md:text-7xl">{game.title}</h1>
          <p className="mt-5 max-w-xl text-lg leading-8 text-white/70">{game.description}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 text-sm">
            <div>
              <dt className="text-white/45">Version</dt>
              <dd className="mt-1 font-medium">{game.version}</dd>
            </div>
            <div>
              <dt className="text-white/45">Development status</dt>
              <dd className="mt-1 font-medium">{game.developmentStatus}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-white/45">Supported devices</dt>
              <dd className="mt-1 font-medium">{game.devices.join(" · ")}</dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href={`/demo/${game.slug}`}>Play Demo</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href={`/partners?game=${game.slug}#inquiry`}>Request Licensing Information</Link>
            </Button>
          </div>
        </div>
      </div>

      <section className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <p className="eyebrow">Gameplay</p>
          <h2 className="font-display mt-3 text-4xl">How the demonstration plays</h2>
        </div>
        <div className="space-y-4 text-base leading-7 text-white/70">
          {game.overview.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <p className="eyebrow">Screenshots</p>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[game.still, game.cover].map((src) => (
            <div key={src} className="relative aspect-video overflow-hidden rounded-[28px] bg-black ring-1 ring-white/10">
              <Image src={src} alt={`${game.title} artwork`} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { DemoExperience } from "@/components/demo/demo-experience";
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
  return { title: game ? `${game.title} demonstration` : "Demonstration" };
}

export default function DemoPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="fixed inset-0 bg-[#070b18]" />}>
      <DemoRoute params={params} />
    </Suspense>
  );
}

async function DemoRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getGame(slug)) notFound();
  return <DemoExperience slug={slug} />;
}

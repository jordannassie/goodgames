"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { brand } from "@/config/brand";
import { getGame } from "@/config/games";
import { HeroScene } from "@/components/home/hero-scene";

const featured = getGame("rocket");

export function Hero() {
  const [showScene, setShowScene] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const narrow = window.matchMedia("(max-width: 767px)");
    const update = () => setShowScene(!reduce.matches && !narrow.matches);
    reduce.addEventListener("change", update);
    narrow.addEventListener("change", update);
    const timeout = window.setTimeout(update, 0);
    return () => {
      window.clearTimeout(timeout);
      reduce.removeEventListener("change", update);
      narrow.removeEventListener("change", update);
    };
  }, []);

  if (!featured) return null;

  return (
    <section className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0">
        {showScene ? (
          <HeroScene />
        ) : (
          <Image
            src="/assets/covers/hero-rocket.jpg"
            alt=""
            fill
            priority
            className="object-cover"
            sizes="100vw"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080d] via-[#07080d]/92 to-[#07080d]/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080d] via-transparent to-[#07080d]/50" />
      </div>

      <div className="relative mx-auto grid min-h-[100svh] max-w-[1280px] items-center gap-12 px-5 pt-28 pb-16 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="eyebrow">Gaming software for operators</p>
          <h1 className="font-display mt-5 max-w-full text-[clamp(2.35rem,8vw,5.5rem)] leading-[0.92] text-balance text-white sm:max-w-[12ch]">
            {brand.tagline}
          </h1>
          <p className="mt-6 max-w-md text-lg leading-8 text-white/70">{brand.subhead}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <Link href="/#games">Explore Games</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/#partners">Become a Partner</Link>
            </Button>
          </div>
          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-white/10 pt-6">
            {[
              ["10", "Original titles"],
              ["HTML5", "Browser native"],
              ["0", "Real-money rails"],
            ].map(([value, label]) => (
              <div key={label}>
                <dt className="font-display text-2xl text-white">{value}</dt>
                <dd className="mt-1 text-xs leading-5 text-white/50">{label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <Link
          href={`/games/${featured.slug}`}
          className="group relative block overflow-hidden rounded-[28px] bg-black shadow-[0_30px_80px_rgba(0,0,0,0.35)] ring-1 ring-white/10"
        >
          <div className="relative aspect-[4/5] sm:aspect-[5/4]">
            <Image
              src="/assets/covers/hero-rocket.jpg"
              alt="Lark, the copper spacecraft from Rocket, flying above a ringed planet"
              fill
              priority
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
              sizes="(min-width: 1024px) 560px, 100vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-black/10" />
            <div className="absolute top-5 left-5">
              <span className="rounded-full bg-black/50 px-3 py-1 text-[11px] tracking-[0.16em] text-white uppercase backdrop-blur">
                Featured · {featured.category}
              </span>
            </div>
            <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
              <div>
                <p className="font-display text-4xl">{featured.title}</p>
                <p className="mt-1 max-w-xs text-sm text-white/75">{featured.tagline}</p>
              </div>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white text-black">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </div>
          </div>
        </Link>
      </div>
    </section>
  );
}

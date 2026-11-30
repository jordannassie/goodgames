import type { Metadata } from "next";
import { Suspense } from "react";
import { PartnerSection } from "@/components/home/partner-section";

export const metadata: Metadata = {
  title: "Partners",
  description: "Discover, evaluate, and license Velora software.",
};

export default function PartnersPage({
  searchParams,
}: {
  searchParams: Promise<{ game?: string }>;
}) {
  return (
    <main className="pt-16">
      <Suspense fallback={<PartnerSection />}>
        <PartnersBody searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function PartnersBody({
  searchParams,
}: {
  searchParams: Promise<{ game?: string }>;
}) {
  const { game } = await searchParams;
  return <PartnerSection presetGame={game ?? ""} />;
}

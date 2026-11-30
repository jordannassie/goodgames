import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <main>
      <PageIntro eyebrow="About" title="A software studio for original games.">
        <p>
          {brand.legalName} designs browser-native games and licenses that software to operators. We are a studio, not a casino. We do not take bets, hold player balances, or pay withdrawals.
        </p>
      </PageIntro>
      <section className="mx-auto grid max-w-[1100px] gap-4 px-5 pb-24 md:grid-cols-3 lg:px-8">
        {[
          ["Original work", "Characters, spacecraft, and environments are made for this catalog. They are not borrowed from other games."],
          ["One platform", "Every operator is a tenant on the same system, with its own people, titles, and license records."],
          ["Demonstrations first", "Public play uses virtual credits so a partner can evaluate a title before any commercial conversation."],
        ].map(([title, copy]) => (
          <article key={title} className="rounded-[24px] bg-white/[0.03] p-6 ring-1 ring-white/10">
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-white/60">{copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

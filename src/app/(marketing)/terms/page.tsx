import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Terms" };

export default function TermsPage() {
  return (
    <main>
      <PageIntro eyebrow="Legal" title="Terms of use">
        <p>These terms cover the public {brand.name} website and its demonstrations.</p>
      </PageIntro>
      <article className="mx-auto max-w-[760px] space-y-6 px-5 pb-24 text-sm leading-7 text-white/70 lg:px-8">
        <p>{brand.legalName} provides software and product information. The public catalog is an evaluation surface. A commercial license is a separate written agreement with an organization.</p>
        <p>Every demonstration is a simulation. Virtual credits have no monetary value. They cannot be deposited, withdrawn, transferred, or redeemed. The site does not accept wagers or process player funds.</p>
        <p>Outcomes in a demonstration are produced on the device for evaluation. They are not a certified game engine and they are not a promise of future game mathematics.</p>
        <p>Artwork, characters, names, and software are owned by {brand.legalName} or its licensors. {brand.name} is a working name. Do not copy the catalog for a competing product.</p>
        <p>The website is provided as available. Contact {brand.email} with questions about these terms.</p>
      </article>
    </main>
  );
}

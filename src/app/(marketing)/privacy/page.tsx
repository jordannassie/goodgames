import type { Metadata } from "next";
import { PageIntro } from "@/components/layout/page-intro";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Privacy" };

export default function PrivacyPage() {
  return (
    <main>
      <PageIntro eyebrow="Legal" title="Privacy policy">
        <p>This policy describes the information the public {brand.name} website handles.</p>
      </PageIntro>
      <article className="mx-auto max-w-[760px] space-y-6 px-5 pb-24 text-sm leading-7 text-white/70 lg:px-8">
        <p>The partnership form asks for your name, company, email, website, operating region, a game of interest, and a message. When Supabase is configured, that inquiry is stored so the studio can reply. Until then, the form tells you to write to {brand.email}.</p>
        <p>Partner login, when enabled, uses Supabase Auth. The browser stores the session cookie issued by that service. We do not put service-role credentials in the browser.</p>
        <p>Game demonstrations run in your browser. Virtual credits stay on the device for this phase and are not a customer account balance.</p>
        <p>We do not sell personal information. To ask for a correction or deletion of an inquiry, email {brand.email}.</p>
      </article>
    </main>
  );
}

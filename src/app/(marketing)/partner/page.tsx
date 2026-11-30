import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { PageIntro } from "@/components/layout/page-intro";
import { Button } from "@/components/ui/button";
import { getSupabaseEnv } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = { title: "Partner" };

const sections = [
  ["Games", "Titles approved for your organization."],
  ["Demonstrations", "Virtual-credit builds your team can evaluate."],
  ["Licenses", "Commercial software license records."],
  ["Branding", "Approved name, color, and logo for demonstrations."],
  ["Documentation", "Integration notes for your team."],
  ["Billing", "Invoices for software fees."],
  ["Support", "Requests tied to your organization."],
  ["Settings", "Members and account status."],
];

export default function PartnerHomePage() {
  return (
    <Suspense
      fallback={
        <main>
          <PageIntro eyebrow="Partners" title="Opening the workspace.">
            <p>Checking the session for this browser.</p>
          </PageIntro>
        </main>
      }
    >
      <PartnerHome />
    </Suspense>
  );
}

async function PartnerHome() {
  if (!getSupabaseEnv()) {
    return (
      <main>
        <PageIntro eyebrow="Partners" title="The workspace connects with Supabase.">
          <p>Add the public project URL and publishable key. Invited users sign in from the partner login. Each organization only sees its own records.</p>
        </PageIntro>
        <div className="px-5 pb-24 lg:px-8">
          <Button asChild>
            <Link href="/partner/login">Partner login</Link>
          </Button>
        </div>
      </main>
    );
  }

  const supabase = await createClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect("/partner/login");

  return (
    <main>
      <PageIntro eyebrow="Partner workspace" title="Your organization space.">
        <p>Signed in as {data.user.email}. Game assignments, licenses, and support stay limited to organizations you belong to. The operating dashboards are the next platform phase.</p>
      </PageIntro>
      <section className="mx-auto grid max-w-[1100px] gap-3 px-5 pb-24 sm:grid-cols-2 lg:px-8">
        {sections.map(([title, copy]) => (
          <article key={title} className="rounded-[22px] bg-white/[0.03] p-5 ring-1 ring-white/10">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-white/55">{copy}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

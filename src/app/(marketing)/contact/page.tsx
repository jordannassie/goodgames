import type { Metadata } from "next";
import { InquiryForm } from "@/components/home/inquiry-form";
import { PageIntro } from "@/components/layout/page-intro";
import { brand } from "@/config/brand";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <main>
      <PageIntro eyebrow="Contact" title="Talk with the studio.">
        <p>
          Partnerships: {brand.email}. Support: {brand.supportEmail}. {brand.location}.
        </p>
      </PageIntro>
      <div className="mx-auto max-w-[860px] px-5 pb-24 lg:px-8">
        <InquiryForm />
      </div>
    </main>
  );
}

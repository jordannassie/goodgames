import { InquiryForm } from "@/components/home/inquiry-form";

const steps = [
  {
    number: "01",
    title: "Discover",
    copy: "Review the original catalog, artwork, and the software capabilities behind each title.",
  },
  {
    number: "02",
    title: "Evaluate",
    copy: "Open a virtual-credit demonstration. Every round is labeled a simulation and has no cash value.",
  },
  {
    number: "03",
    title: "License",
    copy: "If the software fits, we discuss a commercial license, approved titles, and branding for your organization.",
  },
];

export function PartnerSection({ presetGame = "" }: { presetGame?: string }) {
  return (
    <section id="partners" className="border-t border-white/10">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
        <div>
          <p className="eyebrow">Partners</p>
          <h2 className="font-display mt-3 text-4xl leading-[0.95] md:text-6xl">License the software. Keep your own brand.</h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/65">
            Only Good Games is a software studio. We do not operate a casino, hold player funds, or settle wagers. Operators discover a title, evaluate the demonstration, and license it for their own product.
          </p>
          <ol className="mt-10 space-y-6">
            {steps.map((step) => (
              <li key={step.number} className="grid grid-cols-[auto_1fr] gap-4">
                <span className="font-display text-sm text-[#f5c518]">{step.number}</span>
                <div>
                  <p className="font-semibold">{step.title}</p>
                  <p className="mt-1 text-sm leading-6 text-white/60">{step.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div id="inquiry">
          <InquiryForm presetGame={presetGame} />
        </div>
      </div>
    </section>
  );
}

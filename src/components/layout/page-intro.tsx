import Link from "next/link";
import { Button } from "@/components/ui/button";

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-[860px] px-5 pt-10 pb-6 lg:px-8">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="font-display mt-4 text-5xl leading-[0.95] md:text-6xl">{title}</h1>
      <div className="mt-5 max-w-2xl text-base leading-7 text-white/65">{children}</div>
    </section>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Button asChild variant="secondary" size="sm">
      <Link href={href}>{children}</Link>
    </Button>
  );
}

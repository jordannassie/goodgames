import { Logo } from "@/components/brand/logo";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto flex min-h-[70vh] max-w-[720px] flex-col items-start justify-center px-5 pt-24">
        <Logo />
        <h1 className="font-display mt-8 text-5xl">That page is not in the catalog.</h1>
        <p className="mt-4 text-white/65">The link may be old, or the title has not been published.</p>
        <Button asChild className="mt-8">
          <Link href="/">Back to the studio</Link>
        </Button>
      </main>
      <SiteFooter />
    </>
  );
}

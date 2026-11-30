import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { brand } from "@/config/brand";
import { games } from "@/config/games";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#07080d]">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">
            {brand.legalName} builds original browser games and licenses the software to operators.
          </p>
          <p className="mt-4 text-xs leading-5 text-white/40">{brand.nameNote}</p>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Catalog</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {games.slice(0, 6).map((game) => (
              <li key={game.slug}>
                <Link href={`/games/${game.slug}`} className="hover:text-white">
                  {game.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/#games" className="hover:text-white">
                All games
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/technology" className="hover:text-white">Technology</Link></li>
            <li><Link href="/partners" className="hover:text-white">Partners</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/partner/login" className="hover:text-white">Partner login</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-white/40 uppercase">Legal</p>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li><Link href="/privacy" className="hover:text-white">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><a href={`mailto:${brand.email}`} className="hover:text-white">{brand.email}</a></li>
            <li><a href={`mailto:${brand.supportEmail}`} className="hover:text-white">{brand.supportEmail}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-5 text-xs leading-5 text-white/40 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>© {brand.legalName}. {brand.location}.</p>
          <p className="max-w-xl">{brand.simulationLabel}</p>
        </div>
      </div>
    </footer>
  );
}

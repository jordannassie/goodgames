import { useId } from "react";
import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={cn("h-9 w-9", className)} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#2563eb" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="6" width="29" height="20" rx="8" fill={`url(#${id})`} />
      <circle cx="10.5" cy="16" r="1.7" fill="white" />
      <circle cx="10.5" cy="12.2" r="1.15" fill="white" />
      <circle cx="10.5" cy="19.8" r="1.15" fill="white" />
      <circle cx="7.2" cy="16" r="1.15" fill="white" />
      <path d="M17.2 13.1h2.1v2.15h2.15V17.4H19.3v2.15h-2.1V17.4h-2.15v-2.15h2.15z" fill="#f5c518" />
    </svg>
  );
}

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2.5 text-white", className)} aria-label={`${brand.name} home`}>
      <LogoMark />
      {compact ? null : (
        <span className="leading-none">
          <span className="block text-[10px] font-bold tracking-[0.14em] text-white">ONLY GOOD</span>
          <span className="font-display mt-0.5 block text-[15px] tracking-[0.08em] text-[#f5c518]">GAMES</span>
        </span>
      )}
    </Link>
  );
}

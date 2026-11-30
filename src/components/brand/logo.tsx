import Link from "next/link";
import { brand } from "@/config/brand";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 text-white", className)}
      aria-label={`${brand.name} home`}
    >
      <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="16" r="13.2" fill="none" stroke="#3ee0b2" strokeWidth="1.4" />
        <path
          d="M9.2 22.2 16 8.6l6.8 13.6"
          fill="none"
          stroke="white"
          strokeWidth="1.7"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16.2" r="1.7" fill="#3ee0b2" />
      </svg>
      <span className="font-display text-[13px] tracking-[0.22em]">{brand.name.toUpperCase()}</span>
    </Link>
  );
}

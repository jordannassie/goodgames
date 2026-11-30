"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { navigation } from "@/config/brand";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-colors",
        scrolled || open ? "border-white/10 bg-[#07080d]/85 backdrop-blur-xl" : "border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-4 px-5 lg:px-8">
        <Logo />
        <nav className="ml-8 hidden items-center gap-7 text-sm text-white/70 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <Link key={item.href} href={item.href} className="hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <Button asChild variant="ghost" size="sm">
            <Link href="/partner/login">Partner Login</Link>
          </Button>
          <Button asChild size="sm">
            <Link href="/#partners">Become a Partner</Link>
          </Button>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/6 md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open ? (
        <div className="border-t border-white/10 bg-[#07080d] px-5 py-6 md:hidden">
          <nav className="flex flex-col gap-4 text-2xl" aria-label="Mobile">
            {navigation.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setOpen(false)} className="font-display">
                {item.label}
              </Link>
            ))}
            <Link href="/partner/login" onClick={() => setOpen(false)} className="font-display text-white/70">
              Partner Login
            </Link>
            <Button asChild className="mt-3">
              <Link href="/#partners" onClick={() => setOpen(false)}>
                Become a Partner
              </Link>
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

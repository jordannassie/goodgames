"use client";

import {
  Cpu,
  Gamepad2,
  Handshake,
  Home,
  Info,
  Mail,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { navigation } from "@/config/brand";
import { cn } from "@/lib/utils";

const rail = [
  { href: "/", label: "Home", icon: Home },
  { href: "/#games", label: "Games", icon: Gamepad2 },
  { href: "/technology", label: "Technology", icon: Cpu },
  { href: "/partners", label: "Partners", icon: Handshake },
  { href: "/about", label: "About", icon: Info },
  { href: "/contact", label: "Contact", icon: Mail },
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#070b18]">
      <aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-white/10 bg-[#080d1c] py-4 lg:flex",
          collapsed ? "w-[72px]" : "w-56",
        )}
      >
        <div className={cn("flex items-center gap-2 px-3", collapsed ? "flex-col" : "justify-between")}>
          <Logo compact={collapsed} />
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-white/60 hover:bg-white/6 hover:text-white"
            onClick={() => setCollapsed((value) => !value)}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="h-5 w-5" /> : <PanelLeftClose className="h-5 w-5" />}
          </button>
        </div>
        <nav className="mt-6 flex flex-1 flex-col gap-1 px-2" aria-label="Studio">
          {rail.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              title={item.label}
              className={cn(
                "flex h-11 items-center gap-3 rounded-xl text-sm text-white/70 hover:bg-white/6 hover:text-white",
                collapsed ? "justify-center" : "px-3",
              )}
            >
              <item.icon className="h-5 w-5 shrink-0" />
              {collapsed ? <span className="sr-only">{item.label}</span> : item.label}
            </Link>
          ))}
        </nav>
      </aside>

      {mobileOpen ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-black/60" aria-label="Close menu" onClick={() => setMobileOpen(false)} />
          <div className="relative flex h-full w-72 flex-col bg-[#080d1c] p-4">
            <div className="flex items-center justify-between">
              <Logo />
              <button type="button" aria-label="Close menu" onClick={() => setMobileOpen(false)} className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/6">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="mt-8 flex flex-col gap-1" aria-label="Mobile">
              {rail.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex h-12 items-center gap-3 rounded-xl px-3 text-base text-white/80 hover:bg-white/6"
                >
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-black"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-2 border-b border-white/10 bg-[#070b18]/90 px-3 backdrop-blur-xl sm:px-5">
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full hover:bg-white/6 lg:hidden"
            aria-label="Open menu"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="lg:hidden">
            <Logo />
          </div>
          <nav className="ml-2 hidden items-center gap-1 md:flex" aria-label="Primary">
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm text-white/75 hover:bg-white/6 hover:text-white",
                  item.label === "Play" && "bg-[#2563eb] text-white hover:bg-[#3b82f6] hover:text-white",
                )}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <Button asChild variant="secondary" size="sm" className="hidden sm:inline-flex">
              <Link href="/partner/login">Partner Login</Link>
            </Button>
            <Button asChild size="sm">
              <Link href="/partners">Become a Partner</Link>
            </Button>
          </div>
        </header>
        <div className="page-enter min-w-0 flex-1" id="content">
          {children}
        </div>
      </div>
    </div>
  );
}

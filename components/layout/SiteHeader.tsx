"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, X } from "lucide-react";
import { SiteLogo } from "./SiteLogo";
import { CommandSearch } from "./CommandSearch";
import { cn } from "@/lib/utils";

interface SiteHeaderProps {
  onToggleMobileNav?: () => void;
  mobileNavOpen?: boolean;
  showSidebarToggle?: boolean;
}

const NAV_LINKS = [
  { href: "/components", label: "Components" },
  { href: "/templates", label: "Templates" },
  { href: "/devices", label: "Devices" },
  { href: "/playground", label: "Playground" },
  { href: "/about", label: "About" },
];

export function SiteHeader({
  onToggleMobileNav,
  mobileNavOpen = false,
  showSidebarToggle = false,
}: SiteHeaderProps) {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          {showSidebarToggle && onToggleMobileNav && (
            <button
              type="button"
              onClick={onToggleMobileNav}
              aria-label={mobileNavOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileNavOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 hover:bg-zinc-100 lg:hidden"
            >
              {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          )}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <SiteLogo className="h-6 w-6 shrink-0" />
            <span className="text-sm font-semibold tracking-tight text-zinc-950">
              Open UI Library
            </span>
          </Link>

          <nav aria-label="Primary navigation" className="ml-2 hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                    active
                      ? "bg-zinc-100 text-zinc-950"
                      : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-2.5">
          <div className="hidden w-full max-w-[220px] sm:block lg:max-w-xs">
            <CommandSearch />
          </div>
          <Link
            href="/components"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-950 px-3 text-xs font-medium text-white transition-colors hover:bg-zinc-800"
          >
            <Sparkles className="h-3.5 w-3.5 text-teal-300" />
            <span>MIT Free</span>
          </Link>
        </div>
      </div>
    </header>
  );
}

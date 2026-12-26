"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { SiteLogo } from "./SiteLogo";
import { useLayoutScroll } from "./SmoothScrollProvider";

export function SiteFooter() {
  const { scrollToTop } = useLayoutScroll();

  return (
    <footer className="border-t border-zinc-200/80 bg-zinc-50/60">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <SiteLogo className="h-5 w-5" />
            <span className="text-sm font-semibold text-zinc-950">Open UI Library</span>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-500">
            Free, open-source React, Next.js, TypeScript, and Tailwind CSS v4 component library.
            MIT licensed for personal and commercial projects. No account, no paywall, no lock-in.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-zinc-600">
          <Link href="/components" className="hover:text-zinc-950">
            Components
          </Link>
          <Link href="/devices" className="hover:text-zinc-950">
            Devices
          </Link>
          <Link href="/playground" className="hover:text-zinc-950">
            Playground
          </Link>
          <Link href="/about" className="hover:text-zinc-950">
            About &amp; License
          </Link>
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="inline-flex items-center gap-1 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            <ArrowUp className="h-3 w-3" />
            Top
          </button>
        </div>
      </div>
    </footer>
  );
}

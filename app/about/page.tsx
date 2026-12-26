import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { COMPONENTS } from "@/data/components";
import { CATEGORIES } from "@/data/categories";

export const metadata: Metadata = {
  title: "About & MIT License",
  description: "Architecture, open-source license, and design principles of Open UI Library.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white text-zinc-950">
      <main className="mx-auto w-full max-w-3xl flex-1 space-y-8 px-4 py-12 sm:px-6">
        <div className="space-y-3 border-b border-zinc-200 pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">About</p>
          <h1 className="text-3xl font-semibold tracking-tight">Open UI Library</h1>
          <p className="text-sm leading-relaxed text-zinc-600">
            An independent, free, open-source component ecosystem covering {COMPONENTS.length}{" "}
            components across {CATEGORIES.length} categories, built with React, Next.js App Router,
            TypeScript, and Tailwind CSS v4.
          </p>
        </div>

        <section data-reveal="" className="space-y-2">
          <h2 className="text-lg font-semibold">Core Principles</h2>
          <ul className="list-disc space-y-1.5 pl-5 text-sm text-zinc-600">
            <li>Zero registration, zero paid tiers, zero tracking walls.</li>
            <li>Every component is a self-contained, copy-paste-ready TypeScript file.</li>
            <li>Real interactive behavior with keyboard accessibility and reduced-motion support.</li>
            <li>Source viewer reads directly from live registry files—never stale snippets.</li>
          </ul>
        </section>

        <section data-reveal="" className="space-y-2">
          <h2 className="text-lg font-semibold">MIT License</h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Original library source code is released under the MIT License. You may freely use,
            modify, and distribute components in personal and commercial software.
          </p>
        </section>

        <div>
          <Link
            href="/components"
            className="inline-flex h-10 items-center rounded-xl bg-zinc-950 px-4 text-sm font-medium text-white hover:bg-zinc-800"
          >
            Explore Components
          </Link>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}

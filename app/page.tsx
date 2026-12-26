import React from "react";
import Link from "next/link";
import { ArrowRight, Code2, Copy, Layers, MonitorSmartphone, Palette, Sparkles, Terminal } from "lucide-react";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HomeLiveShowcases } from "@/components/catalog/HomeLiveShowcases";
import { CATEGORIES } from "@/data/categories";
import { COMPONENTS, getComponentsByCategory } from "@/data/components";
import { TEMPLATES } from "@/data/templates";

const FAQS = [
  {
    q: "What do I get in Open UI Library?",
    a: `${COMPONENTS.length} independently built React, Next.js, TypeScript, and Tailwind CSS v4 components across ${CATEGORIES.length} categories plus ${TEMPLATES.length} complete multi-section website templates.`,
  },
  {
    q: "Is it really free with no registration or paywalls?",
    a: "Yes. Every component, device mockup, background, and widget is 100% free and MIT licensed for personal and commercial projects with zero account walls.",
  },
  {
    q: "Does the source code match the live preview?",
    a: "Yes. Our detail pages read directly from the live component source files on disk via Shiki so what you copy or download is identical to what runs in the preview.",
  },
  {
    q: "Can I test components in dark mode and mobile widths?",
    a: "Every component page includes a Light, Dark, Checkerboard, and Dot-Grid stage switcher alongside 360px, 390px, 768px, and full-width viewport presets.",
  },
];

export default function HomePage() {
  const readyCount = COMPONENTS.filter((c) => c.status !== "planned").length;

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)] flex-col bg-white text-zinc-950">
      <main className="flex-1">
        {/* Hero */}
        <section
          aria-label="Hero"
          className="flex flex-col justify-center border-b border-zinc-200/80 bg-[radial-gradient(circle_at_top,rgba(15,118,110,0.06),transparent_55%)] lg:min-h-screen"
        >
          <div className="mx-auto w-full max-w-[1440px] px-4 py-16 sm:px-6 sm:py-24">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-3 py-1 text-xs font-medium text-zinc-600 shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                <span>Free &amp; MIT Licensed · {COMPONENTS.length} Components · {CATEGORIES.length} Categories · {TEMPLATES.length} Templates</span>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-6xl">
                Build Better Interfaces{" "}
                <span className="font-serif-editorial font-normal italic text-teal-700">
                  Without Lock-In
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                An independent, open-source UI component library for React, Next.js, TypeScript, and
                Tailwind CSS v4. Inspect live behavior, tune props in the playground, and copy or
                download clean source files directly into your codebase.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/components"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-zinc-950 px-5 text-sm font-medium text-white shadow-sm transition-colors hover:bg-zinc-800"
                >
                  Browse All Components
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/templates"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                >
                  <Layers className="h-4 w-4 text-teal-600" />
                  Browse {TEMPLATES.length} Templates
                </Link>
                <Link
                  href="/playground"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                >
                  Open Live Playground
                </Link>
                <Link
                  href="/devices"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50"
                >
                  <MonitorSmartphone className="h-4 w-4 text-zinc-500" />
                  Device Studio
                </Link>
              </div>
            </div>

            {/* Stats strip */}
            <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center">
                <p className="font-mono text-2xl font-semibold text-zinc-950">{COMPONENTS.length}</p>
                <p className="mt-1 text-xs text-zinc-500">Catalog Components</p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center">
                <p className="font-mono text-2xl font-semibold text-zinc-950">{CATEGORIES.length}</p>
                <p className="mt-1 text-xs text-zinc-500">Curated Categories</p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center">
                <p className="font-mono text-2xl font-semibold text-zinc-950">{TEMPLATES.length}</p>
                <p className="mt-1 text-xs text-zinc-500">Full Website Templates</p>
              </div>
              <div className="rounded-2xl border border-zinc-200 bg-white p-4 text-center">
                <p className="font-mono text-2xl font-semibold text-teal-700">{readyCount}</p>
                <p className="mt-1 text-xs text-zinc-500">Live &amp; MIT Free</p>
              </div>
            </div>
          </div>
        </section>

        {/* Live Interactive Showcases */}
        <HomeLiveShowcases />

        {/* Architecture Pillars */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
          <div data-reveal="" className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-wider text-teal-700">
              Developer Experience
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
              Crafted for real production apps.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Layers,
                title: "Independent Modules",
                desc: "Every component lives in its own typed TSX file with zero black-box runtime dependencies.",
              },
              {
                icon: Palette,
                title: "Multi-Surface Playground",
                desc: "Switch between Light, Dark, Checkerboard, and Dot-Grid stages plus responsive widths.",
              },
              {
                icon: Code2,
                title: "Source-Synced Code",
                desc: "Shiki-highlighted source code is read directly from the live component file on disk.",
              },
              {
                icon: Terminal,
                title: "Copy or Download",
                desc: "One-click copy for install commands, imports, and TSX source—or download the file directly.",
              },
            ].map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  data-reveal=""
                  style={{ "--reveal-delay": `${idx * 65}ms` } as React.CSSProperties}
                  className="rounded-2xl border border-zinc-200/90 bg-zinc-50/40 p-5"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-zinc-200 bg-white text-zinc-800">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-zinc-950">{pillar.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">{pillar.desc}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Category Directory Preview */}
        <section className="border-t border-zinc-200/80 bg-zinc-50/50">
          <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
            <div data-reveal="" className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                  Taxonomy
                </p>
                <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
                  Explore all {CATEGORIES.length} categories
                </h2>
              </div>
              <Link
                href="/components"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-teal-700"
              >
                View full catalog <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {CATEGORIES.map((cat, idx) => {
                const count = getComponentsByCategory(cat.slug).length;
                return (
                  <Link
                    key={cat.slug}
                    href={`/categories/${cat.slug}`}
                    data-reveal=""
                    style={{ "--reveal-delay": `${(idx % 5) * 45}ms` } as React.CSSProperties}
                    className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-4 transition-all hover:border-zinc-300 hover:shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-zinc-900 group-hover:text-teal-700">
                        {cat.name}
                      </span>
                      <span className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[11px] text-zinc-600">
                        {count}
                      </span>
                    </div>
                    <p className="mt-2 line-clamp-2 text-xs text-zinc-500">{cat.description}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* Workflow & FAQ */}
        <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <div data-reveal="" className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                4-Step Workflow
              </p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                From preview to production in seconds.
              </h2>
              <div className="space-y-3 pt-2">
                {[
                  ["01", "Search & Discover", "Press Ctrl+K anywhere to jump to any component or filter by category."],
                  ["02", "Test in Playground", "Toggle light/dark stages, viewport widths, and live component props."],
                  ["03", "Inspect Source", "Verify TypeScript types, Tailwind v4 classes, and accessibility attributes."],
                  ["04", "Copy or Download", "Copy the single file or download the .tsx module straight into your repo."],
                ].map(([num, title, desc]) => (
                  <div key={num} className="flex gap-4 rounded-xl border border-zinc-200 p-4">
                    <span className="font-mono text-xs font-semibold text-teal-700">{num}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-zinc-900">{title}</h3>
                      <p className="mt-0.5 text-xs text-zinc-600">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div data-reveal="" style={{ "--reveal-delay": "90ms" } as React.CSSProperties} className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">FAQ</p>
              <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
                Common questions
              </h2>
              <div className="space-y-3 pt-2">
                {FAQS.map((item) => (
                  <details
                    key={item.q}
                    className="group rounded-xl border border-zinc-200 bg-white p-4"
                  >
                    <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold text-zinc-900">
                      {item.q}
                      <Copy className="h-3.5 w-3.5 text-zinc-400 opacity-0 transition-opacity group-hover:opacity-100" />
                    </summary>
                    <p className="mt-2.5 text-xs leading-relaxed text-zinc-600">{item.a}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}

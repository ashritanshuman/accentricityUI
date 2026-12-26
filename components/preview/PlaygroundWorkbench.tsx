"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { COMPONENTS } from "@/data/components";
import { PlaygroundStage } from "./PlaygroundStage";

export function PlaygroundWorkbench() {
  const [selectedSlug, setSelectedSlug] = useState("add-to-cart-button");
  const activeMeta = useMemo(
    () => COMPONENTS.find((c) => c.slug === selectedSlug) ?? COMPONENTS[0],
    [selectedSlug],
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">
            Interactive Workbench
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950">
            Live Playground
          </h1>
          <p className="mt-1 text-sm text-zinc-600">
            Select any component to test props, light/dark backgrounds, and responsive widths.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <select
            aria-label="Select component for playground"
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="h-10 rounded-xl border border-zinc-200 bg-white px-3 text-sm font-medium text-zinc-900"
          >
            {COMPONENTS.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name} ({c.category})
              </option>
            ))}
          </select>
          <Link
            href={`/components/${activeMeta.slug}`}
            className="inline-flex h-10 items-center rounded-xl border border-zinc-200 bg-zinc-50 px-3.5 text-xs font-medium text-zinc-800 hover:bg-zinc-100"
          >
            View Source
          </Link>
        </div>
      </div>

      <PlaygroundStage meta={activeMeta} />
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AddToCartButton } from "@/registry/buttons/add-to-cart-button";
import { SlideToConfirmButton } from "@/registry/buttons/slide-to-confirm-button";
import { BluetoothFaceWidget } from "@/registry/widgets/bluetooth-face";
import { TorchFaceWidget } from "@/registry/widgets/torch-face";
import { DndFaceWidget } from "@/registry/widgets/dnd-face";
import { JournalWritingCard } from "@/registry/text/journal-writing";
import { PhoneMockupCard } from "@/registry/mockups/phone";
import { IpodMockupCard } from "@/registry/mockups/ipod";

export function HomeLiveShowcases() {
  return (
    <section className="mx-auto max-w-[1440px] space-y-16 px-4 py-16 sm:px-6">
      <div data-reveal="" className="grid items-center gap-10 lg:grid-cols-2">
        <div className="min-w-0 space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">
            Interactive Primitives
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Every preview is live, tactile, and keyboard-accessible.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Test real state transitions directly in the browser—from multi-phase commerce buttons
            and drag-to-confirm sliders to playful status widgets and writing surfaces.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <AddToCartButton />
            <SlideToConfirmButton />
          </div>
          <Link
            href="/components/add-to-cart-button"
            className="inline-flex items-center gap-1.5 pt-2 text-xs font-semibold text-zinc-900 hover:text-teal-700"
          >
            Inspect Add to Cart source <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div
          data-speed="0.97"
          data-lag="0.06"
          className="flex min-w-0 flex-wrap items-center justify-center gap-4 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6"
        >
          <BluetoothFaceWidget />
          <TorchFaceWidget />
          <DndFaceWidget />
        </div>
      </div>

      <div data-reveal="" className="grid items-center gap-10 lg:grid-cols-2">
        <div
          data-speed="1.03"
          data-lag="0.06"
          className="flex flex-wrap items-center justify-center gap-6 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6"
        >
          <PhoneMockupCard variant="titanium" visibleRatio={0.62} />
          <IpodMockupCard variant="silver" />
        </div>

        <div className="space-y-4">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">
            Devices &amp; Editorial
          </p>
          <h2 className="text-2xl font-semibold tracking-tight text-zinc-950 sm:text-3xl">
            Pure CSS hardware frames &amp; editorial workspaces.
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">
            Present mobile, tablet, desktop, watch, and retro UI inside clean CSS-constructed
            mockups, or drop in focused writing workflows with live word counts.
          </p>
          <JournalWritingCard />
          <Link
            href="/devices"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900 hover:text-teal-700"
          >
            Open Device Mockup Studio <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

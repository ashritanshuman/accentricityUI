import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { DocsShell } from "@/components/layout/DocsShell";
import { DeviceStudio } from "@/components/preview/DeviceStudio";
import { getComponentsByCategory } from "@/data/components";

export const metadata: Metadata = {
  title: "Device Mockup Studio",
  description: "Pure CSS and SVG iPhone, iPad, MacBook, Apple Watch, iPod, and Browser mockups.",
};

export default function DevicesPage() {
  const mockups = getComponentsByCategory("mockups");

  return (
    <DocsShell>
      <div className="space-y-8">
        <div className="border-b border-zinc-200 pb-6">
          <p className="font-mono text-xs uppercase tracking-wider text-teal-700">
            Mockups / Studio
          </p>
          <h1 className="mt-1 text-3xl font-semibold tracking-tight text-zinc-950">
            Device Mockup Frames
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">
            Independently crafted CSS &amp; SVG device hardware frames with multiple colorways,
            aspect-safe scaling, and screen slots for your UI.
          </p>
        </div>

        <DeviceStudio />

        <div data-reveal="" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {mockups.map((item) => (
            <Link
              key={item.slug}
              href={`/components/${item.slug}`}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:border-zinc-300 hover:shadow-sm"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-zinc-950 group-hover:text-teal-700">
                  {item.name}
                </h2>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 font-mono text-[10px] capitalize text-zinc-500">
                  {item.status}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-zinc-600">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </DocsShell>
  );
}

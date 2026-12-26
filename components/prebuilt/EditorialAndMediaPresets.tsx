"use client";

import React, { useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, Home, Package, Plus, ShoppingBag, Users } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PrebuiltControlProps } from "./ButtonAndInputPresets";

const ACCENT_CYCLE = ["#4f46e5", "#0f766e", "#2563eb", "#db2777", "#d97706", "#059669"];

export function PrebuiltEditorialSection({
  title,
  category,
  styleKey,
  index,
  accentColor,
  className,
}: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const dark = styleKey.includes("dark");
  const [slide, setSlide] = useState(0);
  const [bag, setBag] = useState(1);
  const [activeImg, setActiveImg] = useState(0);

  if (category === "e-commerce") {
    return (
      <section aria-label={title} className={cn("w-full rounded-2xl border border-zinc-200 bg-white p-5", className)}>
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950">
            {styleKey.includes("order") ? <Package className="h-4 w-4 text-teal-700" /> : <ShoppingBag className="h-4 w-4 text-teal-700" />}
            <span>{title}</span>
          </div>
          <span className="rounded-full bg-zinc-100 px-2.5 py-0.5 font-mono text-[11px] text-zinc-700">
            Bag: {bag} ($ {bag * 89})
          </span>
        </div>
        <div className="mt-4 flex items-center justify-between rounded-xl bg-zinc-50 p-3.5 text-xs">
          <div>
            <p className="font-semibold text-zinc-950">Artisan Linen Overshirt</p>
            <p className="text-zinc-500">In Stock · Free Express Delivery</p>
          </div>
          <button
            type="button"
            onClick={() => setBag((b) => b + 1)}
            style={{ backgroundColor: accent }}
            className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 font-semibold text-white"
          >
            <Plus className="h-3 w-3" /> Add Item
          </button>
        </div>
      </section>
    );
  }

  if (category === "team-sections") {
    return (
      <section aria-label={title} className={cn("w-full rounded-2xl border border-zinc-200 bg-white p-5", className)}>
        <div className="flex items-center gap-2 text-xs font-semibold text-zinc-950">
          <Users className="h-4 w-4 text-teal-700" />
          <span>{title}</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {[
            { n: "Elena L.", r: "Systems" },
            { n: "Marcus R.", r: "Frontend" },
            { n: "Sana K.", r: "A11y" },
          ].map((m, i) => (
            <div key={m.n} className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-3 text-xs">
              <div style={{ backgroundColor: ACCENT_CYCLE[i % ACCENT_CYCLE.length] }} className="flex h-8 w-8 items-center justify-center rounded-full font-semibold text-white">
                {m.n.slice(0, 2)}
              </div>
              <p className="mt-2 font-semibold text-zinc-950">{m.n}</p>
              <p className="text-zinc-500">{m.r}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (category === "blog-sections") {
    return (
      <section aria-label={title} className={cn("w-full rounded-2xl border p-5", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950", className)}>
        <h3 className="text-sm font-semibold">{title}</h3>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {["Design Tokens Architecture", "Accessible Focus Flows"].map((post) => (
            <article key={post} className={cn("rounded-xl border p-3.5 text-xs", dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-zinc-50")}>
              <span className="font-mono text-[10px] text-teal-500">ARTICLE</span>
              <p className="mt-1 font-semibold">{post}</p>
            </article>
          ))}
        </div>
      </section>
    );
  }

  if (category === "gallery") {
    return (
      <div className={cn("w-full max-w-md space-y-2.5", className)}>
        <div className="flex gap-2">
          {["Minimal Architecture", "Studio Light", "Craft Detail"].map((cap, idx) => (
            <button
              key={cap}
              type="button"
              onClick={() => setActiveImg(idx)}
              style={activeImg === idx ? { backgroundColor: accent, color: "#fff" } : undefined}
              className={cn(
                "h-28 rounded-xl border border-zinc-200 p-3 text-left text-xs transition-all",
                activeImg === idx ? "flex-[2]" : "flex-1 bg-zinc-100 text-zinc-700",
              )}
            >
              <span className="font-semibold">{cap}</span>
            </button>
          ))}
        </div>
        <p className="text-[11px] text-zinc-500">{title} · Active panel #{activeImg + 1}</p>
      </div>
    );
  }

  if (category === "carousel-sections") {
    const items = ["Design Foundation", "Motion Primitives", "Responsive Blocks"];
    return (
      <div className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5", className)}>
        <p className="font-mono text-[10px] text-zinc-400">SLIDE {slide + 1} / {items.length}</p>
        <h3 className="mt-1 text-base font-semibold text-zinc-950">{items[slide]}</h3>
        <div className="mt-4 flex items-center justify-between">
          <button type="button" onClick={() => setSlide((s) => (s - 1 + items.length) % items.length)} aria-label="Prev slide" className="rounded-lg border border-zinc-200 p-1.5">
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button type="button" onClick={() => setSlide((s) => (s + 1) % items.length)} aria-label="Next slide" className="rounded-lg border border-zinc-200 p-1.5">
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  if (category === "not-found-pages") {
    return (
      <div className={cn("w-full rounded-2xl border p-8 text-center", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950", className)}>
        <p className="font-mono text-xs text-teal-600">404 NOT FOUND</p>
        <h3 className="mt-2 text-2xl font-semibold">{title}</h3>
        <div className="mt-4 inline-flex gap-2">
          <button type="button" style={{ backgroundColor: accent }} className="inline-flex h-9 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white">
            <Home className="h-3.5 w-3.5" /> Home
          </button>
          <button type="button" className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-zinc-200/40 px-4 text-xs">
            <ArrowLeft className="h-3.5 w-3.5" /> Back
          </button>
        </div>
      </div>
    );
  }

  // about
  return (
    <section aria-label={title} className={cn("w-full rounded-2xl border border-zinc-200 bg-white p-6", className)}>
      <h3 className="text-base font-semibold text-zinc-950">{title}</h3>
      <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
        Independent engineering studio focused on open-source design tooling and resilient frontend primitives.
      </p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
        <div className="rounded-xl bg-zinc-50 p-2.5"><strong>40+</strong><span className="block text-zinc-500">Categories</span></div>
        <div className="rounded-xl bg-zinc-50 p-2.5"><strong>487</strong><span className="block text-zinc-500">Variants</span></div>
        <div className="rounded-xl bg-zinc-50 p-2.5"><strong>42</strong><span className="block text-zinc-500">Templates</span></div>
      </div>
    </section>
  );
}

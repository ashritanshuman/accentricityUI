"use client";

import React, { useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ProductStoreSectionProps {
  variant?: "product-grid" | "cart-drawer" | "admin-list";
  accentColor?: string;
  className?: string;
}

const CATALOG = [
  { id: "p1", name: "Merino Studio Knit", cat: "Apparel", price: 118, stock: 24 },
  { id: "p2", name: "Anodized Desk Lamp", cat: "Objects", price: 165, stock: 12 },
  { id: "p3", name: "Canvas Weekender Bag", cat: "Carry", price: 142, stock: 9 },
];

export function ProductStoreSection({
  variant = "product-grid",
  accentColor = "#18181b",
  className,
}: ProductStoreSectionProps) {
  const [cart, setCart] = useState<Record<string, number>>({ p1: 1 });
  const [category, setCategory] = useState("All");

  const add = (id: string) => setCart((c) => ({ ...c, [id]: (c[id] ?? 0) + 1 }));
  const dec = (id: string) =>
    setCart((c) => {
      const next = { ...c };
      if ((next[id] ?? 0) <= 1) delete next[id];
      else next[id] -= 1;
      return next;
    });

  const totalItems = Object.values(cart).reduce((a, b) => a + b, 0);
  const subtotal = CATALOG.reduce((sum, p) => sum + (cart[p.id] ?? 0) * p.price, 0);

  if (variant === "cart-drawer") {
    return (
      <section aria-label="Shopping bag summary" className={cn("w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-5 shadow-md", className)}>
        <div className="flex items-center justify-between border-b border-zinc-100 pb-3">
          <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-950">
            <ShoppingBag className="h-4 w-4" /> Your Bag ({totalItems})
          </h3>
          <span className="font-mono text-sm font-semibold text-zinc-950">${subtotal}</span>
        </div>

        <div className="mt-4 space-y-3">
          {CATALOG.filter((p) => (cart[p.id] ?? 0) > 0).map((item) => (
            <div key={item.id} className="flex items-center justify-between rounded-xl border border-zinc-100 bg-zinc-50/70 p-3 text-xs">
              <div>
                <p className="font-semibold text-zinc-950">{item.name}</p>
                <p className="text-zinc-500">${item.price} each</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" onClick={() => dec(item.id)} aria-label={`Decrease ${item.name}`} className="rounded-md border border-zinc-200 bg-white p-1">
                  {(cart[item.id] ?? 0) <= 1 ? <Trash2 className="h-3 w-3 text-rose-600" /> : <Minus className="h-3 w-3" />}
                </button>
                <span className="w-4 text-center font-mono">{cart[item.id]}</span>
                <button type="button" onClick={() => add(item.id)} aria-label={`Increase ${item.name}`} className="rounded-md border border-zinc-200 bg-white p-1">
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          ))}
          {totalItems === 0 && (
            <button type="button" onClick={() => add("p1")} className="w-full rounded-xl border border-dashed border-zinc-300 py-4 text-xs text-zinc-600 hover:bg-zinc-50">
              Bag empty — Click to add Merino Studio Knit
            </button>
          )}
        </div>
      </section>
    );
  }

  const visible = category === "All" ? CATALOG : CATALOG.filter((p) => p.cat === category);

  return (
    <section aria-label="E-commerce product catalog" className={cn("w-full space-y-5 rounded-3xl border border-zinc-200 bg-white p-6", className)}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {["All", "Apparel", "Objects", "Carry"].map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setCategory(c)}
              className={cn(
                "rounded-full border px-3 py-1 text-xs font-medium",
                category === c ? "border-zinc-950 bg-zinc-950 text-white" : "border-zinc-200 text-zinc-600 hover:bg-zinc-50",
              )}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-800">
          <ShoppingBag className="h-3.5 w-3.5" />
          <span>{totalItems} items · ${subtotal}</span>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {visible.map((p) => (
          <div key={p.id} className="rounded-2xl border border-zinc-200 p-4 transition-shadow hover:shadow-sm">
            <div className="flex h-28 items-center justify-center rounded-xl bg-zinc-100 text-xs font-mono text-zinc-400">
              {p.cat}
            </div>
            <div className="mt-3 flex items-start justify-between">
              <div>
                <h3 className="text-sm font-semibold text-zinc-950">{p.name}</h3>
                <p className="text-xs text-zinc-500">{p.stock} in stock</p>
              </div>
              <span className="font-mono text-sm font-semibold">${p.price}</span>
            </div>
            <button
              type="button"
              onClick={() => add(p.id)}
              style={{ backgroundColor: accentColor }}
              className="mt-4 h-9 w-full rounded-xl text-xs font-semibold text-white hover:opacity-90"
            >
              Add to Bag ({cart[p.id] ?? 0})
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

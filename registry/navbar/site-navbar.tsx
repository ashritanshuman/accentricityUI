"use client";

import React, { useState } from "react";
import { ChevronDown, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SiteNavbarBlockProps {
  variant?: "sticky-glass" | "pill-floating" | "ecommerce-cart" | "dark-gradient";
  title?: string;
  accentColor?: string;
  className?: string;
}

const LINKS = ["Features", "Components", "Pricing", "Docs"];

export function SiteNavbarBlock({
  variant = "sticky-glass",
  title = "AcmeUI",
  accentColor = "#0f766e",
  className,
}: SiteNavbarBlockProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bagCount, setBagCount] = useState(2);
  const dark = variant === "dark-gradient";

  return (
    <div className={cn("w-full", className)}>
      <header
        className={cn(
          "mx-auto flex h-14 items-center justify-between px-4 transition-all sm:px-6",
          variant === "pill-floating" && "max-w-4xl rounded-full border border-zinc-200 bg-white/90 shadow-md backdrop-blur-md",
          variant === "sticky-glass" && "border-b border-zinc-200 bg-white/90 backdrop-blur-md rounded-xl border",
          variant === "ecommerce-cart" && "border border-zinc-200 bg-white rounded-xl",
          dark && "rounded-xl border border-white/10 bg-gradient-to-r from-zinc-950 via-indigo-950 to-zinc-950 text-white",
        )}
      >
        <div className="flex items-center gap-6">
          <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
            <span style={{ backgroundColor: accentColor }} className="flex h-6 w-6 items-center justify-center rounded-md text-white">
              <Sparkles className="h-3.5 w-3.5" />
            </span>
            {title}
          </span>

          <nav aria-label="Section navbar" className="hidden items-center gap-4 md:flex">
            {LINKS.map((item, idx) =>
              idx === 0 && variant === "sticky-glass" ? (
                <div key={item} className="relative">
                  <button
                    type="button"
                    aria-expanded={menuOpen}
                    onClick={() => setMenuOpen((o) => !o)}
                    className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-950"
                  >
                    {item}
                    <ChevronDown className="h-3.5 w-3.5" />
                  </button>
                  {menuOpen && (
                    <div className="absolute left-0 top-8 z-20 w-52 rounded-xl border border-zinc-200 bg-white p-2 shadow-lg">
                      {["Design Tokens", "Section Blocks", "Live Playground"].map((sub) => (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => setMenuOpen(false)}
                          className="block w-full rounded-lg px-2.5 py-1.5 text-left text-xs text-zinc-700 hover:bg-zinc-100"
                        >
                          {sub}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => e.preventDefault()}
                  className={cn(
                    "text-xs font-medium transition-colors",
                    dark ? "text-zinc-300 hover:text-white" : "text-zinc-600 hover:text-zinc-950",
                  )}
                >
                  {item}
                </a>
              ),
            )}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          {variant === "ecommerce-cart" && (
            <button
              type="button"
              onClick={() => setBagCount((c) => c + 1)}
              aria-label="Shopping bag"
              className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-800 hover:bg-zinc-50"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>{bagCount}</span>
            </button>
          )}
          <span className={cn("hidden h-8 w-8 items-center justify-center rounded-lg sm:inline-flex", dark ? "text-zinc-300 hover:bg-white/10" : "text-zinc-500 hover:bg-zinc-100")}>
            <Search className="h-3.5 w-3.5" />
          </span>
          <button
            type="button"
            style={!dark ? { backgroundColor: accentColor } : undefined}
            className={cn(
              "hidden rounded-full px-3.5 py-1.5 text-xs font-semibold sm:inline-flex",
              dark ? "bg-white text-zinc-950 hover:bg-zinc-200" : "text-white",
            )}
          >
            Get Started
          </button>
          <button
            type="button"
            aria-label={mobileOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((o) => !o)}
            className={cn("inline-flex h-8 w-8 items-center justify-center rounded-lg md:hidden", dark ? "hover:bg-white/10" : "hover:bg-zinc-100")}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div
          className={cn(
            "mt-2 space-y-1 rounded-xl border p-3 md:hidden",
            dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-900",
          )}
        >
          {LINKS.map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase()}`}
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
              }}
              className={cn("block rounded-lg px-3 py-2 text-xs font-medium", dark ? "hover:bg-white/10" : "hover:bg-zinc-100")}
            >
              {l}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

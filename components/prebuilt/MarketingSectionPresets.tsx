"use client";

import React, { useState } from "react";
import { ArrowRight, Check, ChevronDown, Copy, Eye, EyeOff, Github, Menu, ShoppingBag, Sparkles, Star, Terminal, X } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PrebuiltControlProps } from "./ButtonAndInputPresets";

const ACCENT_CYCLE = ["#4f46e5", "#0f766e", "#2563eb", "#db2777", "#d97706", "#059669"];

export function PrebuiltHeroSection({ title, styleKey, index, accentColor, className }: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const dark = styleKey.includes("dark") || styleKey.includes("ai-") || styleKey.includes("orbital");
  const hasGrid = styleKey.includes("grid");
  const hasInput = styleKey.includes("input") || styleKey.includes("prompt") || styleKey.includes("search") || styleKey.includes("subscription") || styleKey.includes("newsletter") || styleKey.includes("code");
  const hasCopy = styleKey.includes("copy");
  const hasDashboard = styleKey.includes("dashboard") || styleKey.includes("interface") || styleKey.includes("feature");
  const [val, setVal] = useState("");
  const [copied, setCopied] = useState(false);

  return (
    <section
      aria-label={title}
      className={cn(
        "w-full rounded-2xl border p-6 sm:p-10 text-center transition-colors",
        dark
          ? "border-white/10 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.22),#09090b_68%)] text-white"
          : hasGrid
            ? "border-zinc-200 bg-[linear-gradient(to_right,#f4f4f5_1px,transparent_1px),linear-gradient(to_bottom,#f4f4f5_1px,transparent_1px)] bg-[size:24px_24px] bg-white text-zinc-950"
            : "border-zinc-200 bg-gradient-to-b from-zinc-50 to-white text-zinc-950",
        className,
      )}
    >
      <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium", dark ? "border-white/15 bg-white/10 text-indigo-200" : "border-zinc-200 bg-white text-zinc-700")}>
        <Sparkles className="h-3 w-3" style={{ color: dark ? "#a5b4fc" : accent }} /> {title}
      </span>
      <h3 className="mx-auto mt-4 max-w-2xl text-2xl font-semibold tracking-tight sm:text-4xl">
        {dark ? "Build Intelligent Interfaces With Speed & Clarity" : "Launch Modern Web Products Faster With Clean UI"}
      </h3>
      <p className={cn("mx-auto mt-3 max-w-xl text-xs leading-relaxed sm:text-sm", dark ? "text-zinc-300" : "text-zinc-600")}>
        Responsive Tailwind v4 hero layout featuring clean hierarchy, semantic buttons, and adaptive dark/light contrast.
      </p>

      {hasInput ? (
        <form onSubmit={(e) => { e.preventDefault(); if (val.trim()) setCopied(true); }} className={cn("mx-auto mt-6 flex max-w-md items-center gap-2 rounded-xl border p-1.5", dark ? "border-white/15 bg-white/10" : "border-zinc-200 bg-white")}>
          <input type="text" value={val} onChange={(e) => { setVal(e.target.value); setCopied(false); }} placeholder={copied ? "Submitted!" : "Enter prompt, URL, or email..."} aria-label="Hero input" className="min-w-0 flex-1 bg-transparent px-2.5 text-xs focus:outline-none" />
          <button type="submit" style={{ backgroundColor: accent }} className="h-8 rounded-lg px-3.5 text-xs font-semibold text-white">
            {copied ? "Done" : "Run"}
          </button>
        </form>
      ) : (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <button type="button" style={{ backgroundColor: accent }} className="inline-flex h-10 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white">
            Get Started <ArrowRight className="h-3.5 w-3.5" />
          </button>
          {hasCopy ? (
            <button type="button" onClick={() => setCopied((c) => !c)} className={cn("inline-flex h-10 items-center gap-1.5 rounded-xl border px-3.5 font-mono text-xs", dark ? "border-white/15 bg-white/5 text-white" : "border-zinc-200 bg-white text-zinc-800")}>
              <Terminal className="h-3.5 w-3.5" />
              {copied ? "Copied CLI" : "npm i open-ui"}
            </button>
          ) : (
            <button type="button" className={cn("inline-flex h-10 items-center rounded-xl border px-4 text-xs font-semibold", dark ? "border-white/15 bg-white/5 text-white" : "border-zinc-200 bg-white text-zinc-800")}>
              Live Demo
            </button>
          )}
        </div>
      )}

      {hasDashboard && (
        <div className={cn("mx-auto mt-6 grid max-w-lg grid-cols-3 gap-2 rounded-xl border p-3 text-left text-xs", dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-white")}>
          <div><span className="opacity-60">ARR</span><p className="font-mono font-semibold">$142k</p></div>
          <div><span className="opacity-60">Users</span><p className="font-mono font-semibold">12.4k</p></div>
          <div><span className="opacity-60">Uptime</span><p className="font-mono font-semibold text-emerald-500">99.9%</p></div>
        </div>
      )}
    </section>
  );
}

export function PrebuiltMarketingSection({ title, category, styleKey, index, accentColor, className }: PrebuiltControlProps) {
  const accent = accentColor || ACCENT_CYCLE[index % ACCENT_CYCLE.length];
  const dark = styleKey.includes("dark");
  const [annual, setAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mobileNav, setMobileNav] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  if (category === "navbar") {
    return (
      <div className={cn("w-full", className)}>
        <header className={cn("flex h-14 items-center justify-between rounded-xl border px-4", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950")}>
          <span className="inline-flex items-center gap-2 text-xs font-semibold">
            <span style={{ backgroundColor: accent }} className="h-5 w-5 rounded-md" />
            {title.split(" ").slice(0, 2).join(" ")}
          </span>
          <nav className="hidden gap-4 text-xs md:flex">
            <span>Product</span><span>Docs</span><span>Pricing</span>
          </nav>
          <div className="flex items-center gap-2">
            {styleKey.includes("cart") && <ShoppingBag className="h-4 w-4" />}
            <button type="button" style={{ backgroundColor: accent }} className="rounded-lg px-3 py-1.5 text-[11px] font-semibold text-white">Sign In</button>
            <button type="button" onClick={() => setMobileNav((o) => !o)} aria-label="Menu" className="md:hidden">
              {mobileNav ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </header>
        {mobileNav && <div className="mt-1.5 rounded-xl border border-zinc-200 bg-white p-3 text-xs md:hidden">Product · Docs · Pricing</div>}
      </div>
    );
  }

  if (category === "pricing") {
    return (
      <section aria-label={title} className={cn("w-full rounded-2xl border p-6", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950", className)}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-base font-semibold">{title}</h3>
          <div className="inline-flex rounded-full border border-zinc-200/30 p-0.5 text-[11px]">
            <button type="button" onClick={() => setAnnual(false)} className={cn("rounded-full px-2.5 py-1", !annual && "bg-zinc-900 text-white")}>Monthly</button>
            <button type="button" onClick={() => setAnnual(true)} className={cn("rounded-full px-2.5 py-1", annual && "bg-zinc-900 text-white")}>Annual</button>
          </div>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {[
            { n: "Starter", p: 0 },
            { n: "Pro", p: annual ? 19 : 29 },
          ].map((pl) => (
            <div key={pl.n} className={cn("rounded-xl border p-4", dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-zinc-50/70")}>
              <p className="text-xs font-semibold">{pl.n}</p>
              <p className="mt-1 font-mono text-2xl font-semibold">${pl.p}<span className="text-xs opacity-60">/mo</span></p>
              <p className="mt-2 inline-flex items-center gap-1 text-[11px] opacity-80"><Check className="h-3 w-3 text-emerald-500" /> MIT Source Access</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (category === "faq-sections") {
    const qs = ["How fast can I adopt these blocks?", "Are keyboard states included?"];
    return (
      <section aria-label={title} className={cn("w-full space-y-2 rounded-2xl border border-zinc-200 bg-white p-5", className)}>
        <h3 className="text-sm font-semibold text-zinc-950">{title}</h3>
        {qs.map((q, i) => (
          <div key={q} className="rounded-xl border border-zinc-200">
            <button type="button" aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? null : i)} className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-medium text-zinc-900">
              <span>{q}</span>
              <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", openFaq === i && "rotate-180")} />
            </button>
            {openFaq === i && <p className="px-3.5 pb-3 text-xs text-zinc-600">Every block copies directly into Next.js App Router with full WCAG keyboard controls.</p>}
          </div>
        ))}
      </section>
    );
  }

  if (category === "testimonial") {
    return (
      <section aria-label={title} className={cn("w-full grid gap-3 sm:grid-cols-2", className)}>
        {["Elena L. · Staff Eng", "Marcus R. · Founder"].map((who) => (
          <blockquote key={who} className={cn("rounded-2xl border p-4 text-xs", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-900")}>
            <div className="flex gap-0.5 text-amber-400">{[0, 1, 2, 3, 4].map((i) => <Star key={i} className="h-3 w-3 fill-current" />)}</div>
            <p className="mt-2 leading-relaxed">&ldquo;{title} helped our team ship consistent interfaces twice as fast.&rdquo;</p>
            <footer className="mt-2 opacity-65">{who}</footer>
          </blockquote>
        ))}
      </section>
    );
  }

  if (category === "trusted-brand") {
    return (
      <div className={cn("flex w-full flex-wrap items-center justify-around gap-4 rounded-xl border border-zinc-200 bg-white px-4 py-5 text-xs font-semibold text-zinc-700", className)}>
        {["Northstar", "Vellum", "Kinetix", "Monolith", "Cobalt"].map((b) => (
          <span key={b} className="tracking-tight">{b}</span>
        ))}
      </div>
    );
  }

  if (category === "forms" || category === "login-form" || category === "newsletter") {
    return (
      <form
        onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
        className={cn("w-full max-w-md space-y-3 rounded-2xl border p-5", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950", className)}
      >
        <h3 className="text-sm font-semibold">{title}</h3>
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" aria-label="Email" className={cn("h-9 w-full rounded-lg border px-3 text-xs bg-transparent", dark ? "border-white/15" : "border-zinc-200")} />
        {category === "login-form" && (
          <div className={cn("flex h-9 items-center rounded-lg border px-3", dark ? "border-white/15" : "border-zinc-200")}>
            <input type={showPwd ? "text" : "password"} required placeholder="Password" aria-label="Password" className="min-w-0 flex-1 bg-transparent text-xs focus:outline-none" />
            <button type="button" onClick={() => setShowPwd((s) => !s)} aria-label="Toggle password">
              {showPwd ? <EyeOff className="h-3.5 w-3.5 opacity-60" /> : <Eye className="h-3.5 w-3.5 opacity-60" />}
            </button>
          </div>
        )}
        <button type="submit" style={{ backgroundColor: accent }} className="h-9 w-full rounded-lg text-xs font-semibold text-white">
          {submitted ? "Submitted!" : category === "newsletter" ? "Subscribe" : "Continue"}
        </button>
      </form>
    );
  }

  if (category === "footer") {
    return (
      <footer className={cn("w-full rounded-2xl border px-5 py-6 text-xs", dark ? "border-white/10 bg-zinc-950 text-zinc-300" : "border-zinc-200 bg-white text-zinc-600", className)}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className={cn("font-semibold", dark ? "text-white" : "text-zinc-950")}>{title}</span>
          <div className="flex gap-4"><span>Components</span><span>Templates</span><span>MIT License</span></div>
        </div>
      </footer>
    );
  }

  if (category === "cta") {
    return (
      <div className={cn("flex w-full flex-col items-center justify-between gap-3 rounded-2xl border p-6 sm:flex-row", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-gradient-to-r from-zinc-50 to-teal-50/60 text-zinc-950", className)}>
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="text-xs opacity-75">Copy production-ready components into your codebase immediately.</p>
        </div>
        <button type="button" style={{ backgroundColor: accent }} className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white">
          {styleKey.includes("github") ? <Github className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          <span>{styleKey.includes("github") ? "Star Repo" : "Get Access"}</span>
        </button>
      </div>
    );
  }

  // feature-sections
  return (
    <section aria-label={title} className={cn("w-full rounded-2xl border p-6", dark ? "border-white/10 bg-zinc-950 text-white" : "border-zinc-200 bg-white text-zinc-950", className)}>
      <h3 className="text-base font-semibold">{title}</h3>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        {["Zero Bloat", "Accessible", "Tailwind v4"].map((f) => (
          <div key={f} className={cn("rounded-xl border p-3.5 text-xs", dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-zinc-50/70")}>
            <strong className="block">{f}</strong>
            <span className="mt-1 block opacity-75">Engineered for rapid shipping.</span>
          </div>
        ))}
      </div>
    </section>
  );
}

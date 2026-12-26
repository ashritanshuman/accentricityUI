"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  Menu,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
  Star,
  Terminal,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface TemplateCatalogItem {
  id: string;
  title: string;
  category: string;
  meta: string;
  price?: number;
  description: string;
}

export interface TemplatePlan {
  name: string;
  monthly: number;
  annual: number;
  popular?: boolean;
  features: string[];
}

export interface TemplateConfig {
  brand: string;
  theme: "light" | "dark";
  accentHex: string;
  navLinks: string[];
  ctaLabel: string;
  announcement?: string;
  heroBadge: string;
  heroTitle: string;
  heroSubtitle: string;
  heroPrimaryCta: string;
  heroSecondaryCta: string;
  heroMode?: "kpis" | "prompt" | "cli" | "booking" | "card";
  metrics: { label: string; value: string; delta: string }[];
  trustedBrands: string[];
  catalogHeading: string;
  catalogMode?: "commerce" | "portfolio" | "services" | "analytics";
  catalogItems: TemplateCatalogItem[];
  stepsHeading: string;
  steps: { num: string; title: string; desc: string }[];
  showPricing?: boolean;
  plans?: TemplatePlan[];
  testimonials: { author: string; role: string; quote: string }[];
  faqs: { q: string; a: string }[];
  bookingHeading?: string;
  bookingButtonLabel?: string;
}

export function WebsiteTemplateShell({ config }: { config: TemplateConfig }) {
  const dark = config.theme === "dark";
  const [mobileMenu, setMobileMenu] = useState(false);
  const [bannerOpen, setBannerOpen] = useState(Boolean(config.announcement));
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState<Record<string, number>>({});
  const [inspectedItem, setInspectedItem] = useState<TemplateCatalogItem | null>(null);
  const [promptInput, setPromptInput] = useState("");
  const [promptResult, setPromptResult] = useState<string | null>(null);
  const [cliCopied, setCliCopied] = useState(false);
  const [annual, setAnnual] = useState(true);
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [bookingName, setBookingName] = useState("");
  const [bookingEmail, setBookingEmail] = useState("");
  const [bookingDate, setBookingDate] = useState("2026-12-28");
  const [bookingDone, setBookingDone] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterDone, setNewsletterDone] = useState(false);

  const categories = ["All", ...Array.from(new Set(config.catalogItems.map((i) => i.category)))];
  const filteredCatalog =
    activeCategory === "All"
      ? config.catalogItems
      : config.catalogItems.filter((i) => i.category === activeCategory);

  const totalBag = Object.values(cart).reduce((a, b) => a + b, 0);
  const bagSubtotal = config.catalogItems.reduce(
    (sum, i) => sum + (cart[i.id] ?? 0) * (i.price ?? 0),
    0,
  );

  const borderCls = dark ? "border-white/10" : "border-zinc-200";
  const cardCls = dark ? "border-white/10 bg-white/5" : "border-zinc-200 bg-white";
  const mutedCls = dark ? "text-zinc-400" : "text-zinc-600";

  return (
    <div
      className={cn(
        "min-h-[640px] w-full overflow-hidden rounded-2xl border text-left transition-colors",
        dark ? "border-white/10 bg-zinc-950 text-zinc-50" : "border-zinc-200 bg-white text-zinc-950",
      )}
    >
      {/* Top Announcement */}
      {bannerOpen && config.announcement && (
        <div
          style={{ backgroundColor: config.accentHex }}
          className="flex items-center justify-between gap-2 px-4 py-2 text-xs font-medium text-white"
        >
          <span className="mx-auto truncate">{config.announcement}</span>
          <button
            type="button"
            onClick={() => setBannerOpen(false)}
            aria-label="Dismiss announcement"
            className="rounded p-0.5 hover:bg-black/15"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      {/* Navigation Bar */}
      <header className={cn("sticky top-0 z-20 border-b backdrop-blur-md", borderCls, dark ? "bg-zinc-950/90" : "bg-white/90")}>
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-2 text-sm font-semibold tracking-tight">
              <span
                style={{ backgroundColor: config.accentHex }}
                className="flex h-6 w-6 items-center justify-center rounded-md text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              {config.brand}
            </span>
            <nav aria-label={`${config.brand} navigation`} className="hidden items-center gap-5 md:flex">
              {config.navLinks.map((lnk) => (
                <a
                  key={lnk}
                  href={`#${lnk.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={(e) => e.preventDefault()}
                  className={cn("text-xs font-medium transition-colors", dark ? "text-zinc-300 hover:text-white" : "text-zinc-600 hover:text-zinc-950")}
                >
                  {lnk}
                </a>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {config.catalogMode === "commerce" && (
              <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", borderCls)}>
                <ShoppingBag className="h-3.5 w-3.5" />
                <span>{totalBag} (${bagSubtotal})</span>
              </span>
            )}
            <button
              type="button"
              style={{ backgroundColor: config.accentHex }}
              className="hidden h-8 items-center rounded-lg px-3.5 text-xs font-semibold text-white sm:inline-flex hover:opacity-90"
            >
              {config.ctaLabel}
            </button>
            <button
              type="button"
              aria-label={mobileMenu ? "Close template menu" : "Open template menu"}
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu((o) => !o)}
              className={cn("inline-flex h-8 w-8 items-center justify-center rounded-lg border md:hidden", borderCls)}
            >
              {mobileMenu ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className={cn("border-t px-4 py-3 space-y-1 md:hidden", borderCls)}>
            {config.navLinks.map((lnk) => (
              <a
                key={lnk}
                href={`#${lnk.toLowerCase()}`}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenu(false);
                }}
                className="block rounded-lg px-3 py-2 text-xs font-medium hover:bg-zinc-500/10"
              >
                {lnk}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className={cn("border-b px-4 py-12 sm:px-6 sm:py-16", borderCls)}>
        <div className="mx-auto max-w-4xl text-center">
          <span
            style={{ color: dark ? "#fff" : config.accentHex, borderColor: dark ? "rgba(255,255,255,0.2)" : undefined }}
            className={cn("inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium", dark ? "bg-white/10" : "bg-zinc-50")}
          >
            <Sparkles className="h-3 w-3" /> {config.heroBadge}
          </span>

          <h2 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">{config.heroTitle}</h2>
          <p className={cn("mx-auto mt-4 max-w-2xl text-sm leading-relaxed sm:text-base", mutedCls)}>
            {config.heroSubtitle}
          </p>

          {config.heroMode === "prompt" ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (promptInput.trim()) setPromptResult(`Generated plan for "${promptInput.trim()}"`);
              }}
              className={cn("mx-auto mt-7 flex max-w-xl items-center gap-2 rounded-2xl border p-2", cardCls)}
            >
              <input
                type="text"
                value={promptInput}
                onChange={(e) => setPromptInput(e.target.value)}
                placeholder="Describe what you want to automate or design..."
                aria-label="Prompt builder input"
                className="min-w-0 flex-1 bg-transparent px-3 text-xs focus:outline-none sm:text-sm"
              />
              <button
                type="submit"
                style={{ backgroundColor: config.accentHex }}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold text-white"
              >
                Run <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>
          ) : (
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                style={{ backgroundColor: config.accentHex }}
                className="inline-flex h-10 items-center gap-2 rounded-xl px-5 text-xs font-semibold text-white shadow-sm hover:opacity-90"
              >
                <span>{config.heroPrimaryCta}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
              {config.heroMode === "cli" ? (
                <button
                  type="button"
                  onClick={() => {
                    setCliCopied(true);
                    setTimeout(() => setCliCopied(false), 1600);
                  }}
                  className={cn("inline-flex h-10 items-center gap-2 rounded-xl border px-4 font-mono text-xs", cardCls)}
                >
                  <Terminal className="h-3.5 w-3.5" />
                  <span>{cliCopied ? "Copied CLI command" : config.heroSecondaryCta}</span>
                </button>
              ) : (
                <button
                  type="button"
                  className={cn("inline-flex h-10 items-center rounded-xl border px-5 text-xs font-semibold", cardCls)}
                >
                  {config.heroSecondaryCta}
                </button>
              )}
            </div>
          )}

          {promptResult && (
            <p className="mt-3 text-xs font-medium text-emerald-500">{promptResult}</p>
          )}

          {/* Metrics Strip */}
          <div className="mt-10 grid grid-cols-2 gap-3 text-left sm:grid-cols-4">
            {config.metrics.map((m) => (
              <div key={m.label} className={cn("rounded-2xl border p-4", cardCls)}>
                <p className={cn("text-[11px]", mutedCls)}>{m.label}</p>
                <div className="mt-1 flex items-baseline justify-between">
                  <span className="font-mono text-lg font-semibold">{m.value}</span>
                  <span style={{ color: config.accentHex }} className="text-[11px] font-semibold">
                    {m.delta}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Strip */}
      <section className={cn("border-b px-4 py-6 sm:px-6", borderCls)}>
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-6 text-xs font-semibold opacity-75">
          {config.trustedBrands.map((b) => (
            <span key={b} className="tracking-tight">
              {b}
            </span>
          ))}
        </div>
      </section>

      {/* Interactive Catalog / Services / Showcase */}
      <section className={cn("border-b px-4 py-12 sm:px-6", borderCls)}>
        <div className="mx-auto max-w-5xl space-y-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{config.catalogHeading}</h3>
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter items">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  style={activeCategory === cat ? { backgroundColor: config.accentHex, borderColor: config.accentHex } : undefined}
                  className={cn(
                    "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    activeCategory === cat ? "text-white" : cn(cardCls, "hover:opacity-80"),
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCatalog.map((item) => (
              <div key={item.id} className={cn("flex flex-col justify-between rounded-2xl border p-5", cardCls)}>
                <div>
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span style={{ color: config.accentHex }}>{item.category}</span>
                    <span className={mutedCls}>{item.meta}</span>
                  </div>
                  <h4 className="mt-2.5 text-base font-semibold">{item.title}</h4>
                  <p className={cn("mt-1.5 text-xs leading-relaxed", mutedCls)}>{item.description}</p>
                </div>

                <div className="mt-4 flex items-center justify-between pt-2">
                  {typeof item.price === "number" ? (
                    <span className="font-mono text-sm font-semibold">${item.price}</span>
                  ) : (
                    <span className={cn("text-[11px] font-mono", mutedCls)}>Verified</span>
                  )}

                  {config.catalogMode === "commerce" ? (
                    <div className="flex items-center gap-1.5">
                      {(cart[item.id] ?? 0) > 0 && (
                        <button
                          type="button"
                          onClick={() => setCart((c) => ({ ...c, [item.id]: Math.max(0, (c[item.id] ?? 0) - 1) }))}
                          aria-label={`Remove one ${item.title}`}
                          className={cn("rounded-lg border p-1.5", borderCls)}
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setCart((c) => ({ ...c, [item.id]: (c[item.id] ?? 0) + 1 }))}
                        style={{ backgroundColor: config.accentHex }}
                        className="inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                      >
                        <Plus className="h-3 w-3" />
                        {(cart[item.id] ?? 0) > 0 ? `In Bag (${cart[item.id]})` : "Add to Bag"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setInspectedItem(inspectedItem?.id === item.id ? null : item)}
                      className={cn("rounded-lg border px-3 py-1.5 text-xs font-medium", borderCls)}
                    >
                      {inspectedItem?.id === item.id ? "Close Details" : "Inspect"}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {inspectedItem && (
            <div className={cn("rounded-2xl border p-4 text-xs", cardCls)}>
              <strong>{inspectedItem.title}</strong> ({inspectedItem.category}) — {inspectedItem.description} [{inspectedItem.meta}]
            </div>
          )}
        </div>
      </section>

      {/* Process / Workflow Steps */}
      <section className={cn("border-b px-4 py-12 sm:px-6", borderCls)}>
        <div className="mx-auto max-w-5xl space-y-6">
          <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">{config.stepsHeading}</h3>
          <div className="grid gap-4 md:grid-cols-3">
            {config.steps.map((st) => (
              <div key={st.num} className={cn("rounded-2xl border p-5", cardCls)}>
                <span style={{ color: config.accentHex }} className="font-mono text-xs font-semibold">
                  STEP {st.num}
                </span>
                <h4 className="mt-2 text-base font-semibold">{st.title}</h4>
                <p className={cn("mt-1.5 text-xs leading-relaxed", mutedCls)}>{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing or Booking Section */}
      {config.showPricing && config.plans ? (
        <section className={cn("border-b px-4 py-12 sm:px-6", borderCls)}>
          <div className="mx-auto max-w-5xl space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-xl font-semibold tracking-tight sm:text-2xl">Plans &amp; Pricing</h3>
              <div className={cn("inline-flex rounded-full border p-1", borderCls)}>
                <button
                  type="button"
                  onClick={() => setAnnual(false)}
                  className={cn("rounded-full px-3 py-1 text-xs font-medium", !annual ? "bg-zinc-900 text-white" : mutedCls)}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setAnnual(true)}
                  className={cn("rounded-full px-3 py-1 text-xs font-medium", annual ? "bg-zinc-900 text-white" : mutedCls)}
                >
                  Annual
                </button>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {config.plans.map((p) => (
                <div key={p.name} className={cn("flex flex-col justify-between rounded-2xl border p-5", cardCls)}>
                  <div>
                    <h4 className="text-base font-semibold">{p.name}</h4>
                    <p className="mt-2 font-mono text-2xl font-semibold">
                      ${annual ? p.annual : p.monthly}
                      <span className={cn("text-xs font-normal", mutedCls)}>/mo</span>
                    </p>
                    <ul className="mt-4 space-y-1.5 text-xs">
                      {p.features.map((f) => (
                        <li key={f} className="flex items-center gap-1.5">
                          <Check className="h-3.5 w-3.5 text-emerald-500" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPlan(p.name)}
                    style={p.popular ? { backgroundColor: config.accentHex } : undefined}
                    className={cn(
                      "mt-5 h-9 w-full rounded-xl text-xs font-semibold",
                      p.popular ? "text-white" : cn("border", borderCls),
                    )}
                  >
                    {selectedPlan === p.name ? `Selected: ${p.name}` : `Choose ${p.name}`}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : (
        <section className={cn("border-b px-4 py-12 sm:px-6", borderCls)}>
          <div className="mx-auto max-w-2xl rounded-3xl border p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: config.accentHex }}>
              <Calendar className="h-3.5 w-3.5" />
              <span>Instant Request</span>
            </div>
            <h3 className="mt-2 text-xl font-semibold">{config.bookingHeading || `Book with ${config.brand}`}</h3>
            {bookingDone ? (
              <div className="mt-4 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-emerald-600">
                Confirmed request for <strong>{bookingName || "Guest"}</strong> on {bookingDate}. Summary sent to {bookingEmail}.
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setBookingDone(true);
                }}
                className="mt-5 grid gap-3 sm:grid-cols-3"
              >
                <input
                  type="text"
                  required
                  value={bookingName}
                  onChange={(e) => setBookingName(e.target.value)}
                  placeholder="Full name"
                  aria-label="Booking name"
                  className={cn("h-10 rounded-xl border px-3 text-xs bg-transparent", borderCls)}
                />
                <input
                  type="email"
                  required
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Booking email"
                  className={cn("h-10 rounded-xl border px-3 text-xs bg-transparent", borderCls)}
                />
                <input
                  type="date"
                  value={bookingDate}
                  onChange={(e) => setBookingDate(e.target.value)}
                  aria-label="Preferred date"
                  className={cn("h-10 rounded-xl border px-3 text-xs bg-transparent", borderCls)}
                />
                <button
                  type="submit"
                  style={{ backgroundColor: config.accentHex }}
                  className="h-10 rounded-xl px-5 text-xs font-semibold text-white sm:col-span-3"
                >
                  {config.bookingButtonLabel || "Confirm Request"}
                </button>
              </form>
            )}
          </div>
        </section>
      )}

      {/* Testimonials & FAQ */}
      <section className={cn("border-b px-4 py-12 sm:px-6", borderCls)}>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Client Feedback</h3>
            {config.testimonials.map((t) => (
              <blockquote key={t.author} className={cn("rounded-2xl border p-4 text-xs", cardCls)}>
                <div className="flex gap-0.5 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3 w-3 fill-current" />
                  ))}
                </div>
                <p className="mt-2 leading-relaxed">&ldquo;{t.quote}&rdquo;</p>
                <footer className={cn("mt-2 font-medium", mutedCls)}>
                  {t.author} · {t.role}
                </footer>
              </blockquote>
            ))}
          </div>

          <div className="space-y-3">
            <h3 className="text-lg font-semibold">Frequently Asked Questions</h3>
            {config.faqs.map((faq, idx) => {
              const open = openFaq === idx;
              return (
                <div key={faq.q} className={cn("rounded-2xl border", cardCls)}>
                  <button
                    type="button"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? null : idx)}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown className={cn("h-4 w-4 shrink-0 transition-transform", open && "rotate-180")} />
                  </button>
                  {open && <p className={cn("px-4 pb-3.5 text-xs leading-relaxed", mutedCls)}>{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-4 py-10 sm:px-6">
        <div className="mx-auto flex max-w-5xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-semibold">{config.brand}</p>
            <p className={cn("mt-1 text-xs", mutedCls)}>
              Built with Open UI Library · Original MIT-licensed template.
            </p>
          </div>
          {newsletterDone ? (
            <p className="text-xs font-medium text-emerald-500">Subscribed {newsletterEmail}</p>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (newsletterEmail.trim()) setNewsletterDone(true);
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Newsletter email..."
                aria-label="Template newsletter email"
                className={cn("h-9 rounded-xl border px-3 text-xs bg-transparent", borderCls)}
              />
              <button
                type="submit"
                style={{ backgroundColor: config.accentHex }}
                className="h-9 rounded-xl px-4 text-xs font-semibold text-white"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>
      </footer>
    </div>
  );
}

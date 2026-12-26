"use client";

import React, { Suspense, useMemo, useState } from "react";
import { Maximize2, Minimize2, RotateCcw, Sliders } from "lucide-react";
import type { ComponentMeta, ControlKey } from "@/data/components";
import { getRegistryComponent } from "@/lib/registry";
import { cn } from "@/lib/utils";

type StageSurface = "light" | "dark" | "checkerboard" | "grid";
type ViewportPreset = "360px" | "390px" | "768px" | "100%";

interface PlaygroundStageProps {
  meta: ComponentMeta;
  showControlsPanel?: boolean;
}

const DEFAULT_AMBER_SLUGS = new Set([
  "3d-button",
  "3d-icon-button",
  "add-to-cart-button",
]);

const ACCENT_SWATCHES = [
  { label: "Ink", value: "#18181b" },
  { label: "Teal", value: "#0f766e" },
  { label: "Blue", value: "#2563eb" },
  { label: "Emerald", value: "#059669" },
  { label: "Amber", value: "#d97706" },
  { label: "Rose", value: "#e11d48" },
];

export function PlaygroundStage({
  meta,
  showControlsPanel = true,
}: PlaygroundStageProps) {
  const [surface, setSurface] = useState<StageSurface>("light");
  const [viewport, setViewport] = useState<ViewportPreset>("100%");
  const [fullscreen, setFullscreen] = useState(false);
  const [remountKey, setRemountKey] = useState(0);
  const [overrides, setOverrides] = useState<Record<string, unknown>>({});

  const Component = useMemo(() => getRegistryComponent(meta.slug), [meta.slug]);

  const setControl = (key: ControlKey, value: unknown) => {
    setOverrides((prev) => ({ ...prev, [key]: value }));
  };

  const resetAll = () => {
    setOverrides({});
    setRemountKey((k) => k + 1);
  };

  const passedProps = useMemo(() => {
    const clean: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(overrides)) {
      if (v !== undefined && v !== "") clean[k] = v;
    }
    return clean;
  }, [overrides]);

  const stageClass =
    surface === "dark"
      ? "bg-zinc-950 text-zinc-50 border-zinc-800"
      : surface === "checkerboard"
        ? "stage-checkerboard text-zinc-950 border-zinc-200"
        : surface === "grid"
          ? "stage-dot-grid text-zinc-950 border-zinc-200"
          : "bg-zinc-50/70 text-zinc-950 border-zinc-200";

  return (
    <div
      className={cn(
        "space-y-4",
        fullscreen && "fixed inset-0 z-50 flex flex-col bg-white p-4 sm:p-6 overflow-y-auto",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2">
        <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Preview background">
          {(["light", "dark", "checkerboard", "grid"] as StageSurface[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setSurface(mode)}
              className={cn(
                "rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors",
                surface === mode
                  ? "bg-zinc-900 text-white"
                  : "text-zinc-600 hover:bg-zinc-100",
              )}
            >
              {mode}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <div className="hidden items-center gap-1 border-r border-zinc-200 pr-2 sm:flex" role="group" aria-label="Preview width">
            {(["360px", "390px", "768px", "100%"] as ViewportPreset[]).map((vp) => (
              <button
                key={vp}
                type="button"
                onClick={() => setViewport(vp)}
                className={cn(
                  "rounded-md px-2 py-1 font-mono text-[11px] transition-colors",
                  viewport === vp
                    ? "bg-zinc-100 font-semibold text-zinc-950"
                    : "text-zinc-500 hover:bg-zinc-50",
                )}
              >
                {vp === "100%" ? "Full" : vp}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetAll}
            aria-label="Reset component state and props"
            className="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            <RotateCcw className="h-3 w-3" />
            Reset
          </button>

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            aria-label={fullscreen ? "Exit fullscreen preview" : "Enter fullscreen preview"}
            className="inline-flex h-7 items-center gap-1 rounded-md border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            {fullscreen ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
            {fullscreen ? "Exit" : "Expand"}
          </button>
        </div>
      </div>

      <div className={cn("grid gap-4", showControlsPanel && meta.controls.length > 0 && "lg:grid-cols-[1fr_280px]")}>
        <div
          className={cn(
            "relative flex min-h-[300px] w-full items-center justify-center overflow-x-auto rounded-2xl border transition-colors",
            meta.isFullWidth ? "p-3 sm:p-5" : "p-6 sm:p-10",
            stageClass,
          )}
        >
          <div
            style={{ width: viewport === "100%" ? "100%" : viewport, maxWidth: "100%" }}
            className={cn(
              "mx-auto",
              meta.isFullWidth ? "w-full" : "flex items-center justify-center",
            )}
          >
            {Component ? (
              <Suspense
                fallback={
                  <div className="text-xs text-zinc-400">Loading component preview...</div>
                }
              >
                <Component key={remountKey} {...passedProps} />
              </Suspense>
            ) : (
              <div className="max-w-sm rounded-xl border border-dashed border-zinc-300 bg-white/90 p-5 text-center text-zinc-700">
                <p className="text-sm font-medium text-zinc-900">{meta.name}</p>
                <p className="mt-1 text-xs text-zinc-500">
                  Scheduled in upcoming implementation batch ({meta.status}).
                </p>
              </div>
            )}
          </div>
        </div>

        {showControlsPanel && meta.controls.length > 0 && (
          <aside
            aria-label="Component property controls"
            className="space-y-4 rounded-2xl border border-zinc-200 bg-white p-4"
          >
            <div className="flex items-center justify-between border-b border-zinc-100 pb-2.5">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-900">
                <Sliders className="h-3.5 w-3.5 text-zinc-500" />
                Playground Controls
              </span>
              <button
                type="button"
                onClick={resetAll}
                className="text-[11px] font-medium text-zinc-500 hover:text-zinc-900"
              >
                Reset
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              {meta.controls.map((ctrl) => {
                if (
                  ctrl === "label" ||
                  ctrl === "title" ||
                  ctrl === "placeholder" ||
                  ctrl === "submitLabel" ||
                  ctrl === "errorMessage" ||
                  ctrl === "urlText"
                ) {
                  return (
                    <label key={ctrl} className="block space-y-1">
                      <span className="font-medium capitalize text-zinc-700">{ctrl}</span>
                      <input
                        type="text"
                        value={(overrides[ctrl] as string) ?? ""}
                        placeholder={`Custom ${ctrl}...`}
                        onChange={(e) => setControl(ctrl, e.target.value)}
                        className="h-8 w-full rounded-lg border border-zinc-200 px-2.5 text-xs text-zinc-900 focus:border-zinc-400 focus:outline-none"
                      />
                    </label>
                  );
                }

                if (
                  ctrl === "disabled" ||
                  ctrl === "defaultChecked" ||
                  ctrl === "showDynamicIsland" ||
                  ctrl === "showCamera" ||
                  ctrl === "animated" ||
                  ctrl === "compact"
                ) {
                  return (
                    <label key={ctrl} className="flex items-center justify-between gap-2 py-1">
                      <span className="font-medium text-zinc-700">{ctrl}</span>
                      <input
                        type="checkbox"
                        checked={Boolean(overrides[ctrl])}
                        onChange={(e) => setControl(ctrl, e.target.checked)}
                        className="h-4 w-4 rounded border-zinc-300"
                      />
                    </label>
                  );
                }

                if (ctrl === "accentColor") {
                  const activeAccent =
                    (overrides.accentColor as string | undefined) ??
                    (DEFAULT_AMBER_SLUGS.has(meta.slug) ? "#d97706" : undefined);
                  return (
                    <div key={ctrl} className="space-y-1.5">
                      <span className="block font-medium text-zinc-700">Accent color</span>
                      <div className="flex flex-wrap gap-1.5">
                        {ACCENT_SWATCHES.map((sw) => (
                          <button
                            key={sw.value}
                            type="button"
                            title={sw.label}
                            aria-label={`Set accent color ${sw.label}`}
                            onClick={() => setControl("accentColor", sw.value)}
                            style={{ backgroundColor: sw.value }}
                            className={cn(
                              "h-6 w-6 rounded-full border border-black/15 transition-transform hover:scale-110",
                              activeAccent === sw.value && "ring-2 ring-zinc-900 ring-offset-2",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  );
                }

                if (ctrl === "radius") {
                  return (
                    <label key={ctrl} className="block space-y-1">
                      <span className="font-medium text-zinc-700">Border radius</span>
                      <select
                        value={(overrides.radius as string) ?? ""}
                        onChange={(e) => setControl("radius", e.target.value || undefined)}
                        className="h-8 w-full rounded-lg border border-zinc-200 px-2 text-xs text-zinc-900"
                      >
                        <option value="">Default</option>
                        <option value="none">None</option>
                        <option value="sm">Small</option>
                        <option value="md">Medium</option>
                        <option value="lg">Large</option>
                        <option value="full">Pill</option>
                      </select>
                    </label>
                  );
                }

                if (ctrl === "variant" || ctrl === "theme") {
                  const options =
                    ctrl === "theme"
                      ? ["light", "dark", "transparent"]
                      : meta.variants && meta.variants.length > 0
                        ? meta.variants
                        : meta.slug === "laptop"
                          ? ["gray", "titanium"]
                          : meta.slug === "phone"
                            ? ["titanium", "purple", "orange", "white", "cherry"]
                            : ["silver", "black", "blue", "rose", "titanium"];
                  return (
                    <label key={ctrl} className="block space-y-1">
                      <span className="font-medium capitalize text-zinc-700">{ctrl}</span>
                      <select
                        value={(overrides[ctrl] as string) ?? ""}
                        onChange={(e) => setControl(ctrl, e.target.value || undefined)}
                        className="h-8 w-full rounded-lg border border-zinc-200 px-2 text-xs capitalize text-zinc-900"
                      >
                        <option value="">Default</option>
                        {options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </label>
                  );
                }

                return null;
              })}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}

"use client";

import React, { Suspense, useMemo, useState } from "react";
import { Code2, Eye, Maximize2, Minimize2 } from "lucide-react";
import type { TemplateMeta } from "@/data/templates";
import type { LoadedSourceFile } from "@/lib/source-loader";
import { getTemplateComponent } from "@/lib/template-registry";
import { CodeViewer } from "@/components/code-viewer/CodeViewer";
import { cn } from "@/lib/utils";

type ViewportWidth = "390px" | "768px" | "100%";

interface TemplatePreviewStageProps {
  meta: TemplateMeta;
  sourceFiles: LoadedSourceFile[];
}

export function TemplatePreviewStage({ meta, sourceFiles }: TemplatePreviewStageProps) {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [viewport, setViewport] = useState<ViewportWidth>("100%");
  const [fullscreen, setFullscreen] = useState(false);

  const Component = useMemo(() => getTemplateComponent(meta.slug), [meta.slug]);

  return (
    <div
      className={cn(
        "space-y-4",
        fullscreen && "fixed inset-0 z-50 flex flex-col overflow-y-auto bg-white p-4 sm:p-6",
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-zinc-200 bg-white px-3 py-2">
        <div className="flex items-center gap-1" role="tablist" aria-label="Template view mode">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "preview"}
            onClick={() => setTab("preview")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              tab === "preview" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100",
            )}
          >
            <Eye className="h-3.5 w-3.5" /> Live Preview
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "code"}
            onClick={() => setTab("code")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
              tab === "code" ? "bg-zinc-950 text-white" : "text-zinc-600 hover:bg-zinc-100",
            )}
          >
            <Code2 className="h-3.5 w-3.5" /> Source Code
          </button>
        </div>

        <div className="flex items-center gap-2">
          {tab === "preview" && (
            <div className="hidden items-center gap-1 border-r border-zinc-200 pr-2 sm:flex" role="group" aria-label="Template viewport width">
              {(["390px", "768px", "100%"] as ViewportWidth[]).map((vp) => (
                <button
                  key={vp}
                  type="button"
                  onClick={() => setViewport(vp)}
                  className={cn(
                    "rounded-md px-2 py-1 font-mono text-[11px]",
                    viewport === vp ? "bg-zinc-100 font-semibold text-zinc-950" : "text-zinc-500 hover:bg-zinc-50",
                  )}
                >
                  {vp === "100%" ? "Desktop" : vp}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((f) => !f)}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-zinc-200 px-2.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100"
          >
            {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
            {fullscreen ? "Exit" : "Fullscreen"}
          </button>
        </div>
      </div>

      {tab === "preview" ? (
        <div className="overflow-x-auto rounded-2xl border border-zinc-200 bg-zinc-100/70 p-2 sm:p-4">
          <div style={{ width: viewport, maxWidth: "100%" }} className="mx-auto transition-all">
            {Component ? (
              <Suspense
                fallback={
                  <div className="rounded-xl border border-zinc-200 bg-white p-12 text-center text-xs text-zinc-500">
                    Loading interactive template...
                  </div>
                }
              >
                <Component />
              </Suspense>
            ) : (
              <div className="rounded-xl border border-zinc-200 bg-white p-8 text-center text-xs text-zinc-500">
                Template module not found.
              </div>
            )}
          </div>
        </div>
      ) : (
        <CodeViewer
          files={sourceFiles}
          installCommand="npm install clsx tailwind-merge lucide-react"
          importStatement={`import { ${meta.exportName} } from "@/${meta.filePath.replace(/\.tsx$/, "")}";`}
        />
      )}
    </div>
  );
}

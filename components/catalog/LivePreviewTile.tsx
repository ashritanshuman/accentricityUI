"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { getRegistryComponent } from "@/lib/registry";
import { cn } from "@/lib/utils";

interface LivePreviewTileProps {
  slug: string;
  isFullWidth?: boolean;
}

export function LivePreviewTile({ slug, isFullWidth = false }: LivePreviewTileProps) {
  const [inView, setInView] = useState(false);
  const hostRef = useRef<HTMLDivElement>(null);
  const Component = useMemo(() => getRegistryComponent(slug), [slug]);

  useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={hostRef}
      onClick={(e) => {
        // Prevent link navigation when interacting with live buttons/inputs inside the preview box
        const tag = (e.target as HTMLElement)?.closest("button, input, select, textarea, a, label");
        if (tag && tag.tagName !== "A") {
          e.preventDefault();
          e.stopPropagation();
        }
      }}
      className={cn(
        "relative flex min-h-[140px] w-full items-center justify-center overflow-hidden rounded-xl border border-zinc-200/80 bg-zinc-50/80 p-3",
        isFullWidth && "items-start",
      )}
    >
      {inView && Component ? (
        <Suspense fallback={<span className="text-[11px] text-zinc-400">Loading preview...</span>}>
          <div className={cn("w-full flex items-center justify-center", isFullWidth && "scale-[0.82] origin-top")}>
            <Component />
          </div>
        </Suspense>
      ) : (
        <span className="text-[11px] text-zinc-400">Preview ready</span>
      )}
    </div>
  );
}

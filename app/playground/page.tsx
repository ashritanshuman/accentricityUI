import React from "react";
import type { Metadata } from "next";
import { DocsShell } from "@/components/layout/DocsShell";
import { PlaygroundWorkbench } from "@/components/preview/PlaygroundWorkbench";

export const metadata: Metadata = {
  title: "Live Playground",
  description: "Interactive sandbox to customize props, themes, and responsive widths across Open UI Library.",
};

export default function PlaygroundPage() {
  return (
    <DocsShell>
      <PlaygroundWorkbench />
    </DocsShell>
  );
}

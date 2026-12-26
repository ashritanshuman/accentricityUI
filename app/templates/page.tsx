import React from "react";
import type { Metadata } from "next";
import { DocsShell } from "@/components/layout/DocsShell";
import { TemplatesDirectory } from "@/components/templates/TemplatesDirectory";

export const metadata: Metadata = {
  title: "Website Templates",
  description: "Browse 42 complete, responsive, MIT-licensed Next.js & Tailwind CSS v4 website templates.",
};

export default function TemplatesPage() {
  return (
    <DocsShell>
      <div className="mx-auto max-w-6xl">
        <TemplatesDirectory />
      </div>
    </DocsShell>
  );
}

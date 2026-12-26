import React from "react";
import type { Metadata } from "next";
import { DocsShell } from "@/components/layout/DocsShell";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";

export const metadata: Metadata = {
  title: "All Components",
  description: "Browse, search, and filter all 207 free React, Next.js, and Tailwind CSS v4 components.",
};

export default async function ComponentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  return (
    <DocsShell>
      <CatalogExplorer
        initialQuery={params.q ?? ""}
        initialCategory={params.category ?? null}
      />
    </DocsShell>
  );
}

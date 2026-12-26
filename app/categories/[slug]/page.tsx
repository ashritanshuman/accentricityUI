import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { DocsShell } from "@/components/layout/DocsShell";
import { CatalogExplorer } from "@/components/catalog/CatalogExplorer";
import { CATEGORIES, resolveCategoryBySlug } from "@/data/categories";

export function generateStaticParams() {
  const params = CATEGORIES.map((c) => ({ slug: c.slug }));
  params.push({ slug: "calender" });
  return params;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cat = resolveCategoryBySlug(slug);
  if (!cat) return { title: "Category Not Found" };
  return {
    title: cat.name,
    description: cat.description,
  };
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cat = resolveCategoryBySlug(slug);
  if (!cat) notFound();

  return (
    <DocsShell>
      <CatalogExplorer
        initialCategory={cat.slug}
        heading={cat.name}
        subheading={cat.description}
      />
    </DocsShell>
  );
}

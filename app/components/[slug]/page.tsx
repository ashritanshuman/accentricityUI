import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ChevronRight, ShieldCheck } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { PlaygroundStage } from "@/components/preview/PlaygroundStage";
import { CodeViewer } from "@/components/code-viewer/CodeViewer";
import { resolveCategoryBySlug } from "@/data/categories";
import {
  COMPONENTS,
  getAdjacentComponents,
  getComponentBySlug,
  getRelatedComponents,
} from "@/data/components";
import { loadComponentSourceFiles } from "@/lib/source-loader";

export function generateStaticParams() {
  return COMPONENTS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getComponentBySlug(slug);
  if (!meta) return { title: "Component Not Found" };
  return {
    title: meta.name,
    description: meta.description,
  };
}

export default async function ComponentDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getComponentBySlug(slug);
  if (!meta) notFound();

  const category = resolveCategoryBySlug(meta.category);
  const { prev, next } = getAdjacentComponents(meta.slug);
  const related = getRelatedComponents(meta, 4);
  const sourceFiles = await loadComponentSourceFiles(meta.filePath, meta.usageSnippet);
  const installCommand = `npm install ${meta.dependencies.join(" ")}`;
  const importStatement = `import { ${meta.exportName} } from "@/${meta.filePath.replace(/\.tsx$/, "")}";`;

  return (
    <DocsShell>
      <article className="mx-auto max-w-4xl space-y-10">
        {/* Breadcrumb */}
        <div className="space-y-4 border-b border-zinc-200 pb-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
            <Link href="/components" className="hover:text-zinc-900">
              Components
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
            <Link
              href={`/categories/${category?.slug ?? meta.category}`}
              className="hover:text-zinc-900"
            >
              {category?.name ?? meta.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
            <span className="font-medium text-zinc-900">{meta.name}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">
              {meta.name}
            </h1>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 font-mono text-[11px] text-zinc-600">
                {meta.taxonomyGroup}
              </span>
              <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-0.5 text-[11px] font-medium capitalize text-teal-700">
                {meta.status}
              </span>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-zinc-600">{meta.description}</p>

          <div className="flex flex-wrap gap-1.5">
            {meta.tags.map((tag) => (
              <Link
                key={tag}
                href={`/components?q=${encodeURIComponent(tag)}`}
                className="rounded-md bg-zinc-100 px-2 py-0.5 font-mono text-[11px] text-zinc-600 hover:bg-zinc-200"
              >
                #{tag}
              </Link>
            ))}
          </div>
        </div>

        {/* Live Interactive Playground */}
        <section aria-labelledby="preview-heading" className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 id="preview-heading" className="text-lg font-semibold text-zinc-950">
              Live Preview &amp; Playground
            </h2>
            <span className="font-mono text-xs text-zinc-400">{meta.exportName}</span>
          </div>
          <PlaygroundStage meta={meta} />
        </section>

        {/* Source Code & Setup */}
        <section data-reveal="" aria-labelledby="setup-heading" className="space-y-4">
          <div>
            <h2 id="setup-heading" className="text-lg font-semibold text-zinc-950">
              Installation &amp; Source Code
            </h2>
            <p className="mt-1 text-xs text-zinc-500">
              Free for personal and commercial use under the MIT License. Copy the helper utility
              and component file directly into your project.
            </p>
          </div>
          <CodeViewer
            files={sourceFiles}
            installCommand={installCommand}
            importStatement={importStatement}
          />
        </section>

        {/* Accessibility & Dependencies */}
        <section data-reveal="" className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-900">
              <ShieldCheck className="h-4 w-4 text-teal-700" />
              Accessibility Notes
            </div>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">{meta.a11yNotes}</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-4">
            <div className="text-xs font-semibold text-zinc-900">Dependencies</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {meta.dependencies.map((dep) => (
                <code
                  key={dep}
                  className="rounded-md border border-zinc-200 bg-white px-2 py-0.5 text-xs text-zinc-700"
                >
                  {dep}
                </code>
              ))}
            </div>
          </div>
        </section>

        {/* Related Components */}
        {related.length > 0 && (
          <section data-reveal="" className="space-y-3 border-t border-zinc-200 pt-8">
            <h2 className="text-base font-semibold text-zinc-950">
              More in {category?.name ?? meta.category}
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/components/${rel.slug}`}
                  className="rounded-xl border border-zinc-200 p-3.5 transition-colors hover:border-zinc-300 hover:bg-zinc-50"
                >
                  <div className="text-sm font-medium text-zinc-900">{rel.name}</div>
                  <p className="mt-1 line-clamp-1 text-xs text-zinc-500">{rel.description}</p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Prev / Next Navigation */}
        <nav
          aria-label="Component pagination"
          className="flex items-center justify-between gap-4 border-t border-zinc-200 pt-6"
        >
          {prev ? (
            <Link
              href={`/components/${prev.slug}`}
              className="group flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-xs hover:border-zinc-300"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-900" />
              <div>
                <div className="text-[10px] uppercase text-zinc-400">Previous</div>
                <div className="font-medium text-zinc-900">{prev.name}</div>
              </div>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/components/${next.slug}`}
              className="group flex items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-right text-xs hover:border-zinc-300"
            >
              <div>
                <div className="text-[10px] uppercase text-zinc-400">Next</div>
                <div className="font-medium text-zinc-900">{next.name}</div>
              </div>
              <ArrowRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-zinc-900" />
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </article>
    </DocsShell>
  );
}

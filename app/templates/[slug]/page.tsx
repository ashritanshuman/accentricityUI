import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, ChevronRight } from "lucide-react";
import { DocsShell } from "@/components/layout/DocsShell";
import { TemplatePreviewStage } from "@/components/templates/TemplatePreviewStage";
import { TEMPLATES, getTemplateBySlug } from "@/data/templates";
import { loadComponentSourceFiles } from "@/lib/source-loader";

export function generateStaticParams() {
  return TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const meta = getTemplateBySlug(slug);
  if (!meta) return { title: "Template Not Found" };
  return {
    title: meta.name,
    description: meta.description,
  };
}

export default async function TemplateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = getTemplateBySlug(slug);
  if (!meta) notFound();

  const idx = TEMPLATES.findIndex((t) => t.slug === slug);
  const prev = idx > 0 ? TEMPLATES[idx - 1] : null;
  const next = idx < TEMPLATES.length - 1 ? TEMPLATES[idx + 1] : null;

  const usageSnippet = `import { ${meta.exportName} } from "@/${meta.filePath.replace(/\.tsx$/, "")}";\n\nexport default function Page() {\n  return <${meta.exportName} />;\n}`;
  const sourceFiles = await loadComponentSourceFiles(meta.filePath, usageSnippet);

  return (
    <DocsShell>
      <article className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-4 border-b border-zinc-200 pb-6">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-zinc-500">
            <Link href="/" className="hover:text-zinc-900">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
            <Link href="/templates" className="hover:text-zinc-900">
              Templates
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-zinc-300" />
            <span className="font-medium text-zinc-900">{meta.name}</span>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-semibold tracking-tight text-zinc-950">{meta.name}</h1>
              <p className="mt-1.5 max-w-2xl text-sm text-zinc-600">{meta.description}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium text-zinc-700">
                {meta.category}
              </span>
              <span className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-xs font-medium capitalize text-teal-800">
                {meta.theme} theme
              </span>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {meta.sections.map((sec) => (
              <span
                key={sec}
                className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-zinc-700"
              >
                {sec}
              </span>
            ))}
          </div>
        </div>

        <TemplatePreviewStage meta={meta} sourceFiles={sourceFiles} />

        <nav
          aria-label="Template pagination"
          className="flex flex-col gap-3 border-t border-zinc-200 pt-6 sm:flex-row sm:justify-between"
        >
          {prev ? (
            <Link
              href={`/templates/${prev.slug}`}
              className="flex items-center gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-xs hover:bg-zinc-50"
            >
              <ArrowLeft className="h-4 w-4 text-zinc-400" />
              <div>
                <p className="text-[11px] text-zinc-500">Previous template</p>
                <p className="font-semibold text-zinc-950">{prev.name}</p>
              </div>
            </Link>
          ) : (
            <div />
          )}
          {next && (
            <Link
              href={`/templates/${next.slug}`}
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-right text-xs hover:bg-zinc-50"
            >
              <div>
                <p className="text-[11px] text-zinc-500">Next template</p>
                <p className="font-semibold text-zinc-950">{next.name}</p>
              </div>
              <ArrowRight className="h-4 w-4 text-zinc-400" />
            </Link>
          )}
        </nav>
      </article>
    </DocsShell>
  );
}

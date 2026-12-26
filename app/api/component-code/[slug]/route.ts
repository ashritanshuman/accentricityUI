import fs from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";
import { getComponentBySlug } from "@/data/components";
import { deriveJsxFromTsx } from "@/lib/code-formats";

const ROOT = process.cwd();

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const meta = getComponentBySlug(slug);
  if (!meta) {
    return NextResponse.json({ error: "Component not found" }, { status: 404 });
  }

  const fullPath = path.join(ROOT, meta.filePath);
  const tsx = fs.existsSync(fullPath)
    ? fs.readFileSync(fullPath, "utf8")
    : `// Source file not found at ${meta.filePath}\n`;

  const jsx = deriveJsxFromTsx(tsx);

  return NextResponse.json({
    slug: meta.slug,
    name: meta.name,
    tsx,
    jsx,
    installCommand: `npm install ${meta.dependencies.join(" ")}`,
    importStatement: `import { ${meta.exportName} } from "@/${meta.filePath.replace(/\.tsx$/, "")}";`,
  });
}

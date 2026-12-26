import fs from "node:fs";
import path from "node:path";
import { codeToHtml } from "shiki";
import { deriveJsxFromTsx } from "./code-formats";

const ROOT = process.cwd();

export interface LoadedSourceFile {
  filename: string;
  language: "tsx" | "jsx" | "html" | "ts" | "css";
  code: string;
  highlightedHtml: string;
}

const CN_HELPER_SOURCE = `import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

/** Read the real registry component file from disk so displayed source always matches the preview. */
export async function loadComponentSourceFiles(
  relativeFilePath: string,
  usageSnippet: string,
): Promise<LoadedSourceFile[]> {
  const fullPath = path.join(ROOT, relativeFilePath);
  let componentCode = "";
  if (fs.existsSync(fullPath)) {
    componentCode = fs.readFileSync(fullPath, "utf8");
  } else {
    componentCode = `// Source pending implementation at ${relativeFilePath}\n`;
  }

  const jsxCode = deriveJsxFromTsx(componentCode);

  const [componentHtml, jsxHtml, cnHtml, usageHtml] = await Promise.all([
    codeToHtml(componentCode, { lang: "tsx", theme: "github-light" }),
    codeToHtml(jsxCode, { lang: "jsx", theme: "github-light" }),
    codeToHtml(CN_HELPER_SOURCE, { lang: "ts", theme: "github-light" }),
    codeToHtml(usageSnippet, { lang: "tsx", theme: "github-light" }),
  ]);

  return [
    {
      filename: relativeFilePath,
      language: "tsx",
      code: componentCode,
      highlightedHtml: componentHtml,
    },
    {
      filename: relativeFilePath.replace(/\.tsx$/, ".jsx"),
      language: "jsx",
      code: jsxCode,
      highlightedHtml: jsxHtml,
    },
    {
      filename: "lib/utils.ts",
      language: "ts",
      code: CN_HELPER_SOURCE,
      highlightedHtml: cnHtml,
    },
    {
      filename: "usage.tsx",
      language: "tsx",
      code: usageSnippet,
      highlightedHtml: usageHtml,
    },
  ];
}

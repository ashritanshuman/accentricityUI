export function deriveJsxFromTsx(tsxCode: string): string {
  return tsxCode
    .replace(/^import type .*;\n?/gm, "")
    .replace(/,\s*type\s+[A-Za-z0-9_]+(?=[,\s}])/g, "")
    .replace(/\btype\s+[A-Za-z0-9_]+,\s*/g, "")
    .replace(/\bexport type [^=]+=\s*[\s\S]*?;\n*/g, "")
    .replace(/\bexport interface [^{]+\{[\s\S]*?\n\}\n*/g, "")
    .replace(/:\s*Record<[^>]+>(?=\s*=)/g, "")
    .replace(/:\s*[A-Z][A-Za-z0-9_<>\[\]|\s&."']+?(?=\s*=|\s*\))/g, "")
    .replace(/(forwardRef|useState|useRef)<[^>]+>\(/g, "$1(")
    .replace(/\s+as\s+[A-Z][A-Za-z0-9_<>\[\]]+/g, "")
    .trimStart();
}

export function formatRenderedHtml(rawHtml: string): string {
  const cleaned = rawHtml
    .replace(/\sdata-testid="[^"]*"/g, "")
    .replace(/<!--\s*\$?\/?-->/g, "")
    .trim();
  if (!cleaned) return "<!-- Preview markup loading -->";

  let indent = 0;
  const tokens = cleaned
    .replace(/>\s*</g, ">\n<")
    .split("\n");
  const lines: string[] = [];

  for (const raw of tokens) {
    const token = raw.trim();
    if (!token) continue;
    const isClosing = /^<\//.test(token);
    const isSelfClosing =
      /\/>$/.test(token) ||
      /^<(area|base|br|col|embed|hr|img|input|link|meta|param|source|track|wbr|path|circle|rect|line|polyline|polygon)(\s|>)/i.test(
        token,
      );
    const hasInlineClose = /^<([a-z0-9-]+)[^>]*>.*<\/\1>$/i.test(token);

    if (isClosing) indent = Math.max(0, indent - 1);
    lines.push(`${"  ".repeat(indent)}${token}`);
    if (/^<[a-zA-Z]/.test(token) && !isClosing && !isSelfClosing && !hasInlineClose) {
      indent += 1;
    }
  }
  return lines.join("\n");
}

export function buildSingleFileHtml(options: {
  title: string;
  bodyHtml: string;
  darkStage?: boolean;
}): string {
  const { title, bodyHtml, darkStage = false } = options;
  const formattedBody = formatRenderedHtml(bodyHtml)
    .split("\n")
    .map((line) => `      ${line}`)
    .join("\n");

  const stageBg = darkStage ? "#09090b" : "#fafafa";
  const stageFg = darkStage ? "#fafafa" : "#09090b";

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${title} — Open UI Library</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --bg: ${stageBg};
      --fg: ${stageFg};
      --accent: #0f766e;
      --ease-tactile: cubic-bezier(0.32, 0.72, 0, 1);
    }
    body {
      margin: 0;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 2rem;
      background: var(--bg);
      color: var(--fg);
      font-family: ui-sans-serif, system-ui, -apple-system, sans-serif;
    }
    @keyframes spin-slow { to { transform: rotate(360deg); } }
    @media (prefers-reduced-motion: reduce) {
      *, *::before, *::after { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
    }
  </style>
</head>
<body>
  <div id="component-root" class="w-full max-w-4xl flex items-center justify-center">
${formattedBody}
  </div>

  <script>
    (() => {
      const root = document.getElementById("component-root");
      if (!root) return;

      // Tabs support (role="tab")
      root.querySelectorAll('[role="tab"]').forEach((tab) => {
        tab.addEventListener("click", () => {
          const list = tab.closest('[role="tablist"]');
          if (!list) return;
          list.querySelectorAll('[role="tab"]').forEach((t) => t.setAttribute("aria-selected", "false"));
          tab.setAttribute("aria-selected", "true");
        });
      });

      // Accordion & dropdown disclosure toggles (aria-expanded)
      root.querySelectorAll('[aria-expanded]').forEach((btn) => {
        btn.addEventListener("click", () => {
          const next = btn.getAttribute("aria-expanded") !== "true";
          btn.setAttribute("aria-expanded", String(next));
        });
      });

      // Accessible switches (role="switch")
      root.querySelectorAll('[role="switch"]').forEach((sw) => {
        sw.addEventListener("click", () => {
          const next = sw.getAttribute("aria-checked") !== "true";
          sw.setAttribute("aria-checked", String(next));
        });
      });

      // Dismissible alerts & banners
      root.querySelectorAll('[aria-label*="Dismiss"], [aria-label*="Close"]').forEach((btn) => {
        btn.addEventListener("click", () => {
          const box = btn.closest('[role="alert"], [role="status"], [role="region"]');
          if (box) box.remove();
        });
      });
    })();
  </script>
</body>
</html>
`;
}

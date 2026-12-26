# Design System Analysis

## 1. Typography & Font Tokens (Observed in CSS Chunk `2zlfk0flr3jp5.css`)

- **Sans**: `Geist` (`--font-geist-sans`) with system fallback.
- **Mono**: `Geist Mono` (`--font-geist-mono`) for code blocks, terminal commands, timers, and keyboard badges.
- **Display Serif**: `Instrument Serif` (`--font-serif-display`) used selectively in editorial headings and editorial components.

## 2. Color & Surface Philosophy

Extracted from the live site FAQ (*"What design principles does it follow?"*) and CSS inspection (`3zcsrtek_xud4.css`):
- **Stage**: Quiet neutral paper-white stage (`#ffffff` / `#fafafa`), deep ink foreground (`#0a0a0a` / `#171717`), muted secondary copy (`neutral-500` / `neutral-600`).
- **Borders**: Hairline neutral borders (`1px solid`, `neutral-200` / `black/8`) rather than heavy drop shadows.
- **Focus States**: Clean border/outline contrast transitions (`focus-visible:outline-2 focus-visible:outline-offset-2`), avoiding noisy decorative glows.
- **Motion**: Crisp cubic-bezier (`cubic-bezier(0.32, 0.72, 0, 1)`) for tactile hardware-like springs; every animated component includes `motion-reduce:transition-none` / `motion-reduce:animate-none`.
- **Responsive Breakpoint Convention**: Base mobile-first styles + `md:` (`768px`) / `lg:` (`1024px`) scaling.

## 3. Open UI Library Design Tokens

While adopting this calm, high-craft editorial discipline for the **platform chrome**, Open UI Library extends the stage with semantic CSS custom properties (`--bg`, `--fg`, `--muted`, `--surface`, `--surface-elevated`, `--border`, `--primary`, `--accent`, `--success`, `--warning`, `--error`) and adds an explicit **Preview Stage Switcher** (Light / Dark / Checkerboard / Transparent) inside the component playground so developers can test components in any target environment.

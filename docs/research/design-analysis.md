# Reference Design & UX Analysis (PrebuiltUI vs Open UI Library)

## 1. Visual Language & Design System Observed on `prebuiltui.com`
- **Palette & Surfaces**: Clean neutral backgrounds (`#ffffff` / `zinc-50` / `slate-950` for dark themes) paired with high-contrast ink foregrounds and subtle indigo/violet, emerald, rose, or amber interactive accents depending on section theme.
- **Typography**: Clean modern sans-serif display headings (`font-semibold` / `font-medium`, tight tracking) paired with muted Slate/Zinc body copy (`text-sm`–`text-base`), hairline badges/pills above headlines (`rounded-full border px-3 py-1 text-xs`), and monospaced technical metadata.
- **Borders, Elevation & Glassmorphism**: Subtle `1px` hairline borders (`border-slate-200`, `border-white/10`), soft elevated hover shadows, animated gradient borders on specialty buttons/cards, and backdrop-blurred sticky/floating pill navbars.
- **Section Cadence**: Marketing templates follow predictable vertical rhythm: Sticky/Floating Navbar -> Full-width Hero (with badge pill, headline, dual CTAs, interactive preview/input/stat strip) -> Trusted Brand Logo Marquee -> Bento/Grid Features -> Interactive Module Tabs or Workflow Steps -> Pricing (with Monthly/Yearly toggle) & Testimonials -> FAQ Accordion -> Conversion CTA Banner -> Multi-Column Newsletter Footer.

## 2. Developer Experience Patterns
- **View / Code Switcher**: Every component card lets users toggle live rendered `View` vs `Code` with language format choices (`HTML` / `React` / `Vue`), one-click copy, and playground launch.
- **Theme Stage Support**: Native Light / Dark / System theme support across component previews and templates.
- **Template Presentation**: Template showcase cards expose category tags, live demo/preview toggle, mobile/tablet/desktop responsiveness verification, and modular section lists.

## 3. Open UI Library Architectural Adaptation
- **Preserve Existing Foundation**: Keep all 207 existing primitives/widgets/mockups/backgrounds intact while extending `data/categories.ts`, `data/components.ts`, and `app/globals.css` with semantic design tokens (`--z-*`, `--duration-*`, dark-surface scopes).
- **Composable Parametric Registry**: Rather than creating 487 near-duplicate files with superficial spacing tweaks, every one of the 40 component categories is backed by rich interactive React + TypeScript + Tailwind v4 components with first-class **variant selectors** (mapping all discovered visual variants—e.g. light, dark, filled, bordered, glowing, dual-border, gradient, compact, toast, interactive carousel, two-column FAQ, monthly/yearly pricing, etc.) cleanly exposed in `PlaygroundStage` and `CodeViewer` (`TSX` + derived `JSX` + `Tailwind`).
- **42 Complete Templates**: Implemented independently as real composable Next.js/React template modules under `templates/` and browsable interactively under `/templates` and `/templates/[slug]` with Light/Dark stage toggle, Desktop/Tablet/Mobile viewport presets, and View/Code inspection.

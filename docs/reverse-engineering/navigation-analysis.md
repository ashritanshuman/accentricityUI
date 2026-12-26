# Navigation & Route Architecture Analysis

## 1. Discovered Routes (All Verified HTTP 200)

| Route Pattern | Count | Purpose |
|---|---|---|
| `/` | 1 | Editorial landing showcase |
| `/components` | 1 | Full 207-component catalog + `?q=` query search |
| `/components/category/[slug]` | 30 | Category-filtered component listing |
| `/components/[slug]` | 207 | Individual component preview, setup, and source code |
| `/about`, `/contact`, `/careers`, `/sponsor`, `/privacy`, `/terms` | 6 | Informational & legal pages |

**Total Public Routes Verified**: **245** (8 static/index routes + 30 category routes + 207 component routes).

## 2. Navigation Patterns Observed

### Top Banner (`<header role="banner">`)
- **Left**: Brand logo + title link to `/`.
- **Center (Catalog/Detail routes)**: Search input (`Search components`) with `Control + K` keyboard shortcut badge (`+ K`).
- **Right**: External GitHub repository link with star badge.
- **Mobile (`360px`/`390px`)**: Top banner compacts to brand + GitHub link; left sidebar collapses into a toggleable drawer (`Menu` + `Close menu` button).

### Left Documentation Sidebar (`<nav aria-label="Component documentation">`)
- **Getting Started**: `Home` (`/`), `All components` (`/components`).
- **Components**: Alphabetically ordered list of all **30 categories**, each displaying its component count badge (e.g., `Buttons 22`, `Widgets 29`, plus `New` badges on recently added categories/items) and nested links to all child components.

### Detail Page Navigation
- **Breadcrumb**: `Home / Components / <Category> / <Component Name>`.
- **Quick Back Links**: `Back to <Category>` and `Components / <Category>`.
- **Utility**: Persistent `Scroll to top` floating button at bottom-right.

## 3. Open UI Library Navigation Improvements

- Keep persistent desktop sidebar + mobile slide-over drawer + `Ctrl+K` / `Cmd+K` command modal accessible from **every** route (including `/` and `/playground`).
- Add **Previous / Next Component** pagination and **Related Components** cards at the bottom of every detail page.
- Add dedicated `/devices` (Device Mockup Studio) and `/playground` routes.
- Normalize `/components/category/calender` → `/categories/calendar` while supporting `/components/category/[slug]` and `calender` aliases for full compatibility.

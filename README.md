# accentricityUI (beta)

Free, open-source UI component and website template library built with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS v4.

Open UI Library provides 735 interactive components across 63 categories alongside 42 complete website templates, live light and dark preview stages, multi-format code export, and zero-registration MIT source ownership.

## Highlights

- 735 Interactive Components across 63 Categories: Buttons, Cards, Inputs, OTP Fields, Forms, Hero Sections, Navbars, Footers, Pricing, Testimonials, FAQ Accordions, Feature Sections, Alerts, Avatars, Badges, Banners, Breadcrumbs, Checkboxes, Cookie Banners, Dropdowns, Menus, Modals, Pagination, Progress Bars, Search Bars, Tabs, Toggles, Tooltips, Device Mockups, Gradients, Patterns, Widgets, Docks, Notifications, Tables, Loaders, Galleries, Audio, Files, Calendars, Events, Socials, and Editorial layouts.
- 42 Complete Website Templates: Full multi-section interactive templates across SaaS, AI Agents, Creative Agencies, Developer Portfolios, E-Commerce, Restaurants, Coffee Shops, Healthcare Clinics, Education, Architecture, Real Estate, Finance & Analytics, Hospitality, and Fitness.
- View and Code Switcher: Every component card on /components and /categories/[slug] supports instant switching between live interactive previews and copyable code in HTML (Single File CSS and JS), React (JSX), and React (TSX).
- Source-Synced Code Viewer: Component and template detail pages read directly from the real TSX files on disk using Shiki syntax highlighting, line numbers, file tabs, one-click Copy, and file download.
- Live Playground and Device Studio: Test Light, Dark, Checkerboard, and Dot-Grid stages, switch responsive widths (360px, 390px, 768px, Full), tune live component props, and preview content inside CSS/SVG Phone, iPad, MacBook, Watch, iPod, and Browser frames.
- Global Keyboard Search: Press Ctrl+K (or Cmd+K) anywhere to search across components and website templates with full backdrop blur and keyboard arrow navigation.
- Smooth Scroll Choreography: Global GSAP ScrollSmoother and ScrollTrigger integration with IntersectionObserver reveal states and prefers-reduced-motion compliance.
- Accessibility First: Built with semantic landmarks, keyboard roving/Escape dismissal, visible focus rings, and ARIA attributes verified with automated unit and Chromium browser tests.

## Tech Stack

- Framework: Next.js 15 (App Router) and React 19
- Language: TypeScript (strict mode)
- Styling: Tailwind CSS v4, clsx, and tailwind-merge
- Motion: GSAP (ScrollSmoother and ScrollTrigger)
- Icons: Lucide React (ISC License)
- Syntax Highlighting: Shiki (MIT License)
- Validation: Zod (MIT License)
- Testing: Vitest, React Testing Library, and Playwright

## Routes Overview

- / — Hero, live showcases, architecture pillars, 63-category directory, workflow steps, and FAQ
- /components — Searchable PrebuiltUI-style directory with category sidebar and View/Code cards
- /categories/[slug] — Dedicated category views with quick section jump links and live previews
- /components/[slug] — Individual interactive playground stage, prop controls, and Shiki source tabs
- /templates — Filterable gallery of all 42 website templates across light/dark themes and industries
- /templates/[slug] — Live responsive template preview (Desktop / 768px / 390px / Fullscreen) and source code
- /devices — Dedicated Device Mockup Studio
- /playground — Multi-component interactive workbench
- /about — Library architecture and license information
- /api/component-code/[slug] — On-demand TSX and derived JSX loader endpoint

## Getting Started

Prerequisites: Node.js 20+ and npm.

Install dependencies and start the local development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000 in your browser.

## Scripts

```bash
npm run dev         # Start Next.js development server
npm run typecheck   # Run TypeScript compiler checks (tsc --noEmit)
npm run lint        # Run ESLint across the repository
npm test            # Run Vitest unit and integration test suites
npm run test:watch  # Run Vitest in watch mode
npm run build       # Build production Next.js bundle
npm run start       # Start production Next.js server
npm run test:e2e    # Run Playwright Chromium end-to-end and responsive tests
```

## Project Structure

```text
.github/            GitHub Actions CI workflow
app/                Next.js App Router pages, layout, global CSS tokens, and API route
components/         Shell navigation, catalog explorer, section cards, playground, and code viewer
data/               Zod-validated metadata for 735 components, 63 categories, and 42 templates
docs/               Research notes, design system analysis, and component/template inventories
lib/                Lazy registries, search/sorting, HTML/JSX formatters, Shiki loader, clipboard
registry/           Independent copy-ready React/TypeScript components organized by category
templates/          42 complete interactive website template entry modules
tests/              Vitest unit/integration suites and Playwright cross-viewport E2E specs
```

## Catalog Summary

| Metric | Count |
|---|---:|
| Total Registered Components | 735 |
| Categories | 63 |
| Website Templates | 42 |
| Static / SSG App Routes | 915 |

## Publishing to GitHub

Before pushing changes to a GitHub repository:

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Verify git status only tracks source, configuration, tests, and documentation (dependencies and build caches such as node_modules/, .next/, test-results/, and *.tsbuildinfo are ignored via .gitignore).

## Deployment

Build and run on any Node.js host or serverless platform supporting Next.js 15:

```bash
npm run build
npm run start
```

## Contributing & Community

Please review the project documentation before opening pull requests:

- Contribution Guide: CONTRIBUTING.md
- Code of Conduct: CODE_OF_CONDUCT.md
- Security Policy: SECURITY.md
- Changelog: CHANGELOG.md

## License

Original source code is licensed under the MIT License (see LICENSE). Third-party runtime packages retain their respective open-source licenses.

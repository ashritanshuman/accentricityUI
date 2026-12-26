# Catalog & Discovery Analysis

## 1. Catalog Structure (`/components`)

- **Header**: `Components / Docs` eyebrow, `All Available components.` H1, subtitle summarizing **207 components** across **30 categories**.
- **Display**: Dense scannable grid/list of all 207 items, each showing an initial/icon badge, component title, category label, and one-line behavioral summary.
- **Search**: Supports URL query parameter `/components?q=<term>` (e.g. `/components?q=face` linked from the homepage) plus global `Ctrl+K` modal search.

## 2. Category Breakdown (30 Reference Categories → 207 Components)

| Reference Category | Count | Mapped Taxonomy Group |
|---|---|---|
| `audio` | 3 | O. Audio |
| `background-gradient` | 26 | H. Backgrounds |
| `background-pattern` | 6 | H. Backgrounds |
| `buttons` | 22 | A. Buttons |
| `calender` | 5 | S. Calendars and Events |
| `docks` | 5 | F. Navigation and Docks |
| `dropdowns` | 7 | L. Dropdowns and Menus |
| `event` | 1 | S. Calendars and Events |
| `files` | 2 | P. Files |
| `folder` | 1 | P. Files |
| `forms` | 5 | C. Forms |
| `frames` | 5 | Q. Frames and Decorations |
| `gallery` | 10 | N. Gallery and Media |
| `inputs` | 14 | B. Inputs |
| `loaders` | 3 | M. Loaders |
| `mockups` | 6 | I. Device Mockups |
| `notifications` | 10 | G. Notifications |
| `others` | 5 | U. Other Components |
| `otp` | 2 | B. Inputs |
| `pricing` | 2 | D. Cards |
| `profile` | 4 | T. Users and Profiles |
| `resources` | 1 | U. Other Components |
| `socials` | 10 | J. Social Components |
| `table` | 6 | K. Tables |
| `text` | 10 | R. Text and Editorial |
| `travel` | 2 | U. Other Components |
| `underlines` | 1 | R. Text and Editorial |
| `users` | 3 | T. Users and Profiles |
| `wallet` | 1 | U. Other Components |
| **Total** | **207** | **All mapped to A–U** |

## 3. Detail Page Universal Sections

Observed across **207 / 207** component detail pages:
1. Breadcrumb & Category links
2. `H1` title + SEO meta summary + behavioral description
3. `Preview` section with live interactive React component
4. `Setup` / `How to use` section:
   - MIT license notice
   - Step 1: `npm install clsx tailwind-merge lucide-react` (+ copy button)
   - Step 2: `lib/cn.ts` snippet (+ copy button)
   - Step 3: `components/<category>/<slug>.tsx` source code (+ copy button)
   - Step 4: Usage snippet (`import { ... }` + JSX example + copy button)

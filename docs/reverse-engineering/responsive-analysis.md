# Responsive Behavior & Breakpoint Analysis

## 1. Breakpoints Inspected

| Viewport | Layout Behavior Observed | Open UI Library Target Standard |
|---|---|---|
| `1440px` Desktop | 3-zone docs layout (sticky left category sidebar + centered article column + generous whitespace) | Max-width container (`1440px`), persistent sidebar (`260px`), optional playground inspector panel |
| `1280px` Laptop | Same 2/3-zone layout without horizontal scroll; header search (`Ctrl+K`) inline | Clean fit within `1280px`, code blocks scroll horizontally inside container only |
| `1024px` Tablet Landscape | Compact sidebar + single-column main content | Sidebar collapsible or compact (`240px`), 2-column catalog grid |
| `768px` Tablet Portrait | Sidebar transitions toward drawer; catalog cards stack cleanly | Mobile drawer toggle, 2-column catalog grid, stacked playground controls |
| `390px` Mobile | Verified on `/components/phone` via REA (`steps/57`): compact top banner, drawer button, full-width preview stage | Single-column catalog, touch-friendly `44px` min tap targets, horizontal-scroll-free previews |
| `360px` Small Mobile | Verified on `/components` via REA (`steps/76`): header omits inline searchbox; `Close navigation menu` drawer controls | Zero horizontal overflow (`scrollWidth <= innerWidth`), readable `13px–14px` code blocks |

## 2. Responsive Rules Enforced in Open UI Library

1. Every page and preview stage enforces `overflow-x-hidden` on outer layout shells while keeping wide tables/code blocks scrollable inside their own bounded containers.
2. Device mockups scale proportionally using CSS aspect ratios / responsive max-widths so an iPad or MacBook frame never overflows `360px` mobile screens.
3. All interactive controls (buttons, switches, sliders, OTP boxes, calendar days) remain usable via both pointer/touch and keyboard.

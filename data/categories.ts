import { z } from "zod";

export const CategoryKindSchema = z.enum([
  "primitive",
  "section",
  "widget",
  "mockup",
  "background",
]);
export type CategoryKind = z.infer<typeof CategoryKindSchema>;

export const CategorySchema = z.object({
  slug: z.string(),
  referenceSlug: z.string(),
  name: z.string(),
  taxonomyGroup: z.string(),
  description: z.string(),
  kind: CategoryKindSchema.optional(),
  isNew: z.boolean().optional(),
});

export type CategoryMeta = z.infer<typeof CategorySchema>;

export const CATEGORIES: CategoryMeta[] = [
  // Existing 30 Core Categories
  { slug: "buttons", referenceSlug: "buttons", name: "Buttons", taxonomyGroup: "A. Buttons", kind: "primitive", description: "Tactile, 3D, neumorphic, glowing border, stateful, and gesture-driven button controls." },
  { slug: "inputs", referenceSlug: "input", name: "Inputs", taxonomyGroup: "B. Inputs", kind: "primitive", description: "Accessible text, password, phone, chat, upload, select, date, and combobox fields." },
  { slug: "otp", referenceSlug: "otp", name: "OTP", taxonomyGroup: "B. Inputs", kind: "primitive", description: "Multi-cell verification code inputs with paste and keyboard navigation." },
  { slug: "forms", referenceSlug: "form", name: "Forms", taxonomyGroup: "C. Forms", kind: "section", description: "Complete validated auth, lead generation, contact, password reset, and newsletter workflows." },
  { slug: "pricing", referenceSlug: "pricing-card", name: "Pricing", taxonomyGroup: "D. Cards", kind: "section", description: "Interactive billing toggle cards, tiered pricing sections, and retail pricing tags." },
  { slug: "widgets", referenceSlug: "widgets", name: "Widgets", taxonomyGroup: "E. Widgets", kind: "widget", description: "Clocks, timers, health trackers, weather, compass, and expressive utility faces." },
  { slug: "docks", referenceSlug: "docks", name: "Docks", taxonomyGroup: "F. Navigation and Docks", kind: "primitive", description: "macOS magnification docks, app launchers, editor toolbars, and spotlight bars." },
  { slug: "notifications", referenceSlug: "notifications", name: "Notifications", taxonomyGroup: "G. Notifications", kind: "primitive", description: "OS banners, incoming calls, deployment updates, delivery alerts, and toasts." },
  { slug: "background-gradient", referenceSlug: "background-gradient", name: "Background Gradients", taxonomyGroup: "H. Backgrounds", kind: "background", description: "Atmospheric aurora, mesh, noir, ink-wash, and paper-fold surfaces.", isNew: true },
  { slug: "background-pattern", referenceSlug: "background-pattern", name: "Background Patterns", taxonomyGroup: "H. Backgrounds", kind: "background", description: "Crisp CSS/SVG dot grids, graph paper, diagonal boxes, and fine grain textures.", isNew: true },
  { slug: "mockups", referenceSlug: "mockups", name: "Device Mockups", taxonomyGroup: "I. Device Mockups", kind: "mockup", description: "Pure CSS/SVG iPhone, iPad, MacBook, Watch, iPod, and Browser frames." },
  { slug: "socials", referenceSlug: "social-media", name: "Socials", taxonomyGroup: "J. Social Components", kind: "primitive", description: "GitHub graphs, social posts, polls, profile cards, chat bubbles, and team cards." },
  { slug: "table", referenceSlug: "table", name: "Tables", taxonomyGroup: "K. Tables", kind: "primitive", description: "Sortable, filterable, selectable, and paginated data tables." },
  { slug: "dropdowns", referenceSlug: "dropdown-menu", name: "Dropdowns", taxonomyGroup: "L. Dropdowns and Menus", kind: "primitive", description: "Action menus, file menus, share menus, filter/sort, and workspace switchers." },
  { slug: "loaders", referenceSlug: "loaders", name: "Loaders", taxonomyGroup: "M. Loaders", kind: "primitive", description: "Animated SVG script loaders, spinners, and kinetic text indicators.", isNew: true },
  { slug: "gallery", referenceSlug: "image-gallery", name: "Gallery", taxonomyGroup: "N. Gallery and Media", kind: "section", description: "Photo albums, polaroids, film strips, expand accordions, and curated walls." },
  { slug: "audio", referenceSlug: "audio", name: "Audio", taxonomyGroup: "O. Audio", kind: "widget", description: "Music players, interactive playlists, and compact now-playing bars." },
  { slug: "files", referenceSlug: "files", name: "Files", taxonomyGroup: "P. Files", kind: "primitive", description: "Thermal receipts, terminal logs, and document surface components." },
  { slug: "folder", referenceSlug: "folder", name: "Folder", taxonomyGroup: "P. Files", kind: "primitive", description: "Layered interactive folder tab cards." },
  { slug: "frames", referenceSlug: "frames", name: "Frames", taxonomyGroup: "Q. Frames and Decorations", kind: "primitive", description: "Circle-cut, hard-shadow polaroid, sticky-note, and transform frames.", isNew: true },
  { slug: "text", referenceSlug: "text", name: "Text & Editorial", taxonomyGroup: "R. Text and Editorial", kind: "primitive", description: "Annotated callouts, drop caps, magazine covers, notepads, and journals." },
  { slug: "underlines", referenceSlug: "underlines", name: "Underlines", taxonomyGroup: "R. Text and Editorial", kind: "primitive", description: "Expressive ink and highlight underline treatments." },
  { slug: "calendar", referenceSlug: "calender", name: "Calendars", taxonomyGroup: "S. Calendars and Events", kind: "widget", description: "Month pickers, week strips, date ranges, booking slots, and event countdowns." },
  { slug: "event", referenceSlug: "event", name: "Events", taxonomyGroup: "S. Calendars and Events", kind: "widget", description: "Interactive event and cinema ticket cards." },
  { slug: "users", referenceSlug: "users", name: "Users", taxonomyGroup: "T. Users and Profiles", kind: "primitive", description: "Presence docks, user profiles, and member directories." },
  { slug: "profile", referenceSlug: "profile", name: "Profiles", taxonomyGroup: "T. Users and Profiles", kind: "primitive", description: "Contact profiles, staff cards, and team member grids." },
  { slug: "others", referenceSlug: "others", name: "Others", taxonomyGroup: "U. Other Components", kind: "widget", description: "Progress rings, stacked cards, keyboard shortcuts, voice assistant, and Wi-Fi toggles." },
  { slug: "resources", referenceSlug: "resources", name: "Resources", taxonomyGroup: "U. Other Components", kind: "primitive", description: "Curated resource link panels and developer toolbars." },
  { slug: "travel", referenceSlug: "travel", name: "Travel", taxonomyGroup: "U. Other Components", kind: "widget", description: "Flight boarding passes and stamped travel postcards." },
  { slug: "wallet", referenceSlug: "wallet", name: "Wallet", taxonomyGroup: "U. Other Components", kind: "widget", description: "Digital wallet passes and membership cards." },

  // Expanded PrebuiltUI-Inspired Primitives (17)
  { slug: "alert", referenceSlug: "alert", name: "Alerts", taxonomyGroup: "G. Notifications", kind: "primitive", description: "Success, warning, error, archived, and dismissible notification alert variants.", isNew: true },
  { slug: "avatar", referenceSlug: "avatar", name: "Avatars", taxonomyGroup: "T. Users and Profiles", kind: "primitive", description: "Rounded, square, status-ringed, group-stacked, and profile chip avatars.", isNew: true },
  { slug: "badge", referenceSlug: "badge", name: "Badges", taxonomyGroup: "D. Cards", kind: "primitive", description: "Offer pills, order-tracking tags, version labels, status dots, and dismissible chips.", isNew: true },
  { slug: "banner", referenceSlug: "banner", name: "Banners", taxonomyGroup: "G. Notifications", kind: "section", description: "Countdown launch bars, promotional financing strips, and dismissible announcements.", isNew: true },
  { slug: "breadcrumbs", referenceSlug: "breadcrumbs", name: "Breadcrumbs", taxonomyGroup: "F. Navigation and Docks", kind: "primitive", description: "Chevron, slash, hairline card, and collapsible hierarchical trail navigation.", isNew: true },
  { slug: "card", referenceSlug: "card", name: "Cards", taxonomyGroup: "D. Cards", kind: "primitive", description: "Gradient-border hover cards, metric highlight cards, profile, and product surfaces.", isNew: true },
  { slug: "checkbox", referenceSlug: "checkbox", name: "Checkboxes", taxonomyGroup: "B. Inputs", kind: "primitive", description: "Outlined radio cards, dot checkboxes, indeterminate groups, and tier selectors.", isNew: true },
  { slug: "cookie-policy", referenceSlug: "cookie-policy", name: "Cookie Policy", taxonomyGroup: "G. Notifications", kind: "primitive", description: "GDPR/privacy consent banners, preference toggles, and compact floating notices.", isNew: true },
  { slug: "menu", referenceSlug: "menu", name: "Menus", taxonomyGroup: "L. Dropdowns and Menus", kind: "primitive", description: "Settings menus, action popovers, and keyboard-accessible option lists.", isNew: true },
  { slug: "modal", referenceSlug: "modal", name: "Modals", taxonomyGroup: "G. Notifications", kind: "primitive", description: "Accessible dialog overlays with focus restoration, support sheets, and offer cards.", isNew: true },
  { slug: "pagination", referenceSlug: "pagination", name: "Pagination", taxonomyGroup: "F. Navigation and Docks", kind: "primitive", description: "Numbered, square-outlined, filled, and compact counter pagination bars.", isNew: true },
  { slug: "progress-bar", referenceSlug: "progress-bar", name: "Progress Bars", taxonomyGroup: "M. Loaders", kind: "primitive", description: "Circular gauges, reading scroll indicators, labeled meters, and step tracks.", isNew: true },
  { slug: "promotional", referenceSlug: "promotional", name: "Promotional", taxonomyGroup: "D. Cards", kind: "section", description: "App launch spotlights, checkout discount popups, and gradient conversion banners.", isNew: true },
  { slug: "search-bar", referenceSlug: "search-bar", name: "Search Bars", taxonomyGroup: "B. Inputs", kind: "primitive", description: "Icon search inputs, pill command bars, filterable category searches, and suggestions.", isNew: true },
  { slug: "tabs", referenceSlug: "tabs", name: "Tabs", taxonomyGroup: "F. Navigation and Docks", kind: "primitive", description: "Underline indicator, rounded segmented pills, vertical rails, and keyboard panels.", isNew: true },
  { slug: "toggle-switch", referenceSlug: "toggle-switch", name: "Toggle Switches", taxonomyGroup: "B. Inputs", kind: "primitive", description: "Dark, focus-ringed, compact medium, and labeled large tactile toggle switches.", isNew: true },
  { slug: "tooltips", referenceSlug: "tooltips", name: "Tooltips", taxonomyGroup: "U. Other Components", kind: "primitive", description: "Directional hover/focus tooltips, social icon hints, and action confirmation tips.", isNew: true },

  // Expanded PrebuiltUI-Inspired Marketing & Application Sections (16)
  { slug: "hero-section", referenceSlug: "hero-section", name: "Hero Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Split dashboard, orbital AI prompt, grid-gradient, and editorial marketing heroes.", isNew: true },
  { slug: "navbar", referenceSlug: "navbar", name: "Navbars", taxonomyGroup: "F. Navigation and Docks", kind: "section", description: "Sticky glass headers, floating pill bars, mega-dropdowns, and mobile drawer navs.", isNew: true },
  { slug: "footer", referenceSlug: "footer", name: "Footers", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Multi-column newsletter footers, dark app-store footers, and minimal sitemaps.", isNew: true },
  { slug: "feature-sections", referenceSlug: "feature-sections", name: "Feature Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Bento grids, gradient capability highlights, tabbed workflows, and user stats.", isNew: true },
  { slug: "cta", referenceSlug: "cta", name: "CTA Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "GitHub star banners, gradient launch cards, split contact, and email capture CTAs.", isNew: true },
  { slug: "faq-sections", referenceSlug: "faq-sections", name: "FAQ Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Single/multi-open accessible accordions and two-column support callout FAQs.", isNew: true },
  { slug: "testimonial", referenceSlug: "testimonial", name: "Testimonials", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Masonry customer review grids, spotlight quote cards, and interactive sliders.", isNew: true },
  { slug: "team-sections", referenceSlug: "team-sections", name: "Team Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Leadership profile cards, social link grids, and hover-bio team showcases.", isNew: true },
  { slug: "blog-sections", referenceSlug: "blog-sections", name: "Blog Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Dark editorial grids, category-filtered article cards, and featured insight posts.", isNew: true },
  { slug: "about", referenceSlug: "about", name: "About Sections", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Company philosophy splits, milestone counters, video story cards, and grid borders.", isNew: true },
  { slug: "trusted-brand", referenceSlug: "trusted-brand", name: "Trusted Brands", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Infinite SVG logo marquees, monochrome partner grids, and enterprise trust strips.", isNew: true },
  { slug: "carousel-sections", referenceSlug: "carousel-sections", name: "Carousels", taxonomyGroup: "N. Gallery and Media", kind: "section", description: "Horizontal slide tracks, interactive testimonial carousels, and profile sliders.", isNew: true },
  { slug: "e-commerce", referenceSlug: "e-commerce", name: "E-Commerce", taxonomyGroup: "D. Cards", kind: "section", description: "Filterable product catalogs, interactive shopping cart summaries, and admin tables.", isNew: true },
  { slug: "login-form", referenceSlug: "login-form", name: "Login & Auth", taxonomyGroup: "C. Forms", kind: "section", description: "Split editorial authentication pages, dark glass login cards, and OAuth forms.", isNew: true },
  { slug: "newsletter", referenceSlug: "newsletter", name: "Newsletters", taxonomyGroup: "C. Forms", kind: "section", description: "Dark subscribe cards, inline footer capture bars, and validated offer popups.", isNew: true },
  { slug: "not-found-pages", referenceSlug: "not-found-pages", name: "404 Pages", taxonomyGroup: "V. Marketing Sections", kind: "section", description: "Dark cosmic, editorial minimal, and actionable recovery 404 error screens.", isNew: true },
];

const SLUG_ALIASES: Record<string, string> = {
  calender: "calendar",
  "pricing-card": "pricing",
  "dropdown-menu": "dropdowns",
  "image-gallery": "gallery",
  "social-media": "socials",
  form: "forms",
  input: "inputs",
};

export function resolveCategoryBySlug(slug: string): CategoryMeta | undefined {
  const normalized = SLUG_ALIASES[slug] ?? slug;
  return CATEGORIES.find((c) => c.slug === normalized || c.referenceSlug === slug);
}

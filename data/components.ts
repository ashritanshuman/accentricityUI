import { z } from "zod";

export const ComponentStatusSchema = z.enum(["planned", "implemented", "tested"]);
export type ComponentStatus = z.infer<typeof ComponentStatusSchema>;

export const ControlKeySchema = z.enum([
  "label",
  "title",
  "placeholder",
  "submitLabel",
  "errorMessage",
  "disabled",
  "defaultChecked",
  "accentColor",
  "radius",
  "variant",
  "theme",
  "urlText",
  "showDynamicIsland",
  "showCamera",
  "min",
  "max",
  "initialValue",
  "height",
  "intensity",
  "animated",
  "compact",
]);
export type ControlKey = z.infer<typeof ControlKeySchema>;

export const ComponentMetaSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  category: z.string(),
  referenceCategory: z.string(),
  taxonomyGroup: z.string(),
  description: z.string(),
  tags: z.array(z.string()),
  framework: z.array(z.string()),
  dependencies: z.array(z.string()),
  status: ComponentStatusSchema,
  featured: z.boolean().optional(),
  isNew: z.boolean().optional(),
  isFullWidth: z.boolean().optional(),
  variants: z.array(z.string()).optional(),
  filePath: z.string(),
  exportName: z.string(),
  usageSnippet: z.string(),
  controls: z.array(ControlKeySchema),
  a11yNotes: z.string(),
});

export type ComponentMeta = z.infer<typeof ComponentMetaSchema>;

import { PREBUILT_COMPONENTS } from "./prebuilt-components";

const CORE_COMPONENTS: ComponentMeta[] = [
  {
    "id": "music-player",
    "slug": "music-player",
    "name": "Music Player",
    "category": "audio",
    "referenceCategory": "audio",
    "taxonomyGroup": "O. Audio",
    "description": "Full dark player card with cover art, album info, progress scrubber with times, and transport controls. Not a bar \u2014 the whole now-playing screen.",
    "tags": [
      "audio",
      "music",
      "player"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/audio/music-player.tsx",
    "exportName": "MusicPlayerCard",
    "usageSnippet": "import { MusicPlayerCard } from \"@/registry/audio/music-player\";\n\nexport function Example() {\n  return <MusicPlayerCard />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "music-playlist",
    "slug": "music-playlist",
    "name": "Music Playlist",
    "category": "audio",
    "referenceCategory": "audio",
    "taxonomyGroup": "O. Audio",
    "description": "Playlist card with cover, header stats, and a track list where each row toggles play independently. One component, full playlist UI.",
    "tags": [
      "audio",
      "music",
      "playlist"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/audio/music-playlist.tsx",
    "exportName": "MusicPlaylistCard",
    "usageSnippet": "import { MusicPlaylistCard } from \"@/registry/audio/music-playlist\";\n\nexport function Example() {\n  return <MusicPlaylistCard />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "now-playing-bar",
    "slug": "now-playing-bar",
    "name": "Now Playing Bar",
    "category": "audio",
    "referenceCategory": "audio",
    "taxonomyGroup": "O. Audio",
    "description": "Compact dark player bar with artwork, track info, transport controls, and a scrubber. The footer bar every music app eventually needs.",
    "tags": [
      "audio",
      "bar",
      "now",
      "playing"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/audio/now-playing-bar.tsx",
    "exportName": "NowPlayingBar",
    "usageSnippet": "import { NowPlayingBar } from \"@/registry/audio/now-playing-bar\";\n\nexport function Example() {\n  return <NowPlayingBar />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "arc-bands-background",
    "slug": "arc-bands-background",
    "name": "Arc Bands",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Retro poster arcs with sky, teal, amber, and rose blending in soft radial gradients from the base \u2014 festivals, launches, and playful brand moments.",
    "tags": [
      "arc",
      "background",
      "background-gradient",
      "bands"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/arc-bands-background.tsx",
    "exportName": "ArcBandsBackground",
    "usageSnippet": "import { ArcBandsBackground } from \"@/registry/background-gradient/arc-bands-background\";\n\nexport function Example() {\n  return <ArcBandsBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "aurora-background",
    "slug": "aurora-background",
    "name": "Aurora Background",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Soft aurora wash with lime, mint, cyan, and blue blobs over a warm paper base \u2014 wrap any page section or hero and pass children on top.",
    "tags": [
      "aurora",
      "background",
      "background-gradient"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/background-gradient/aurora-background.tsx",
    "exportName": "AuroraBackground",
    "usageSnippet": "import { AuroraBackground } from \"@/registry/background-gradient/aurora-background\";\n\nexport function Example() {\n  return <AuroraBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "cherry-petal-background",
    "slug": "cherry-petal-background",
    "name": "Cherry Petal",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Soft spring canvas with drifting cherry petals and a blush radial glow \u2014 weddings, florists, and seasonal campaigns.",
    "tags": [
      "background",
      "background-gradient",
      "cherry",
      "petal"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/cherry-petal-background.tsx",
    "exportName": "CherryPetalBackground",
    "usageSnippet": "import { CherryPetalBackground } from \"@/registry/background-gradient/cherry-petal-background\";\n\nexport function Example() {\n  return <CherryPetalBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "coral-glow-background",
    "slug": "coral-glow-background",
    "name": "Coral Glow",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Warm aurora wash in rose, peach, coral, and gold over a blush paper base \u2014 beauty, lifestyle, and invitation hero sections.",
    "tags": [
      "background",
      "background-gradient",
      "coral",
      "glow"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/coral-glow-background.tsx",
    "exportName": "CoralGlowBackground",
    "usageSnippet": "import { CoralGlowBackground } from \"@/registry/background-gradient/coral-glow-background\";\n\nexport function Example() {\n  return <CoralGlowBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-arc-bands-background",
    "slug": "dark-arc-bands-background",
    "name": "Dark Arc Bands",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Blended sky, teal, amber, and rose arcs on a midnight base \u2014 cinematic dark posters and event keynotes.",
    "tags": [
      "arc",
      "background",
      "background-gradient",
      "bands",
      "dark"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-arc-bands-background.tsx",
    "exportName": "DarkArcBandsBackground",
    "usageSnippet": "import { DarkArcBandsBackground } from \"@/registry/background-gradient/dark-arc-bands-background\";\n\nexport function Example() {\n  return <DarkArcBandsBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-aurora-background",
    "slug": "dark-aurora-background",
    "name": "Dark Aurora",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Charcoal stage with soft teal, cyan, and emerald aurora blooms \u2014 premium dark hero sections and product launches.",
    "tags": [
      "aurora",
      "background",
      "background-gradient",
      "dark"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-aurora-background.tsx",
    "exportName": "DarkAuroraBackground",
    "usageSnippet": "import { DarkAuroraBackground } from \"@/registry/background-gradient/dark-aurora-background\";\n\nexport function Example() {\n  return <DarkAuroraBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-carbon-spotlight-background",
    "slug": "dark-carbon-spotlight-background",
    "name": "Dark Carbon Spotlight",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Carbon black stage with a soft overhead spotlight and vignette \u2014 product reveals, keynotes, and gallery dark modes.",
    "tags": [
      "background",
      "background-gradient",
      "carbon",
      "dark",
      "spotlight"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-carbon-spotlight-background.tsx",
    "exportName": "DarkCarbonSpotlightBackground",
    "usageSnippet": "import { DarkCarbonSpotlightBackground } from \"@/registry/background-gradient/dark-carbon-spotlight-background\";\n\nexport function Example() {\n  return <DarkCarbonSpotlightBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-ember-background",
    "slug": "dark-ember-background",
    "name": "Dark Ember",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Warm noir base with amber, ember orange, and rose glow pools \u2014 luxury dining, nightlife, and editorial dark modes.",
    "tags": [
      "background",
      "background-gradient",
      "dark",
      "ember"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-ember-background.tsx",
    "exportName": "DarkEmberBackground",
    "usageSnippet": "import { DarkEmberBackground } from \"@/registry/background-gradient/dark-ember-background\";\n\nexport function Example() {\n  return <DarkEmberBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-ink-field-background",
    "slug": "dark-ink-field-background",
    "name": "Dark Ink Field",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Near-black canvas with soft graphite ink washes \u2014 galleries, studios, and minimal dark editorial layouts.",
    "tags": [
      "background",
      "background-gradient",
      "dark",
      "field",
      "ink"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-ink-field-background.tsx",
    "exportName": "DarkInkFieldBackground",
    "usageSnippet": "import { DarkInkFieldBackground } from \"@/registry/background-gradient/dark-ink-field-background\";\n\nexport function Example() {\n  return <DarkInkFieldBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-midnight-mesh-background",
    "slug": "dark-midnight-mesh-background",
    "name": "Dark Midnight Mesh",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Midnight frost mesh with whisper-soft grid, teal and sky blooms, and a gentle vignette \u2014 dashboards, terminals, and refined dark UI.",
    "tags": [
      "background",
      "background-gradient",
      "dark",
      "mesh",
      "midnight"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-midnight-mesh-background.tsx",
    "exportName": "DarkMidnightMeshBackground",
    "usageSnippet": "import { DarkMidnightMeshBackground } from \"@/registry/background-gradient/dark-midnight-mesh-background\";\n\nexport function Example() {\n  return <DarkMidnightMeshBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-rose-noir-background",
    "slug": "dark-rose-noir-background",
    "name": "Dark Rose Noir",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Elegant noir with restrained rose and crimson bloom accents \u2014 fashion, beauty, and premium dark branding.",
    "tags": [
      "background",
      "background-gradient",
      "dark",
      "noir",
      "rose"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-rose-noir-background.tsx",
    "exportName": "DarkRoseNoirBackground",
    "usageSnippet": "import { DarkRoseNoirBackground } from \"@/registry/background-gradient/dark-rose-noir-background\";\n\nexport function Example() {\n  return <DarkRoseNoirBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dark-teal-depth-background",
    "slug": "dark-teal-depth-background",
    "name": "Dark Teal Depth",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Deep oceanic black with layered teal and cyan depth blooms \u2014 fintech, dev tools, and refined SaaS dark themes.",
    "tags": [
      "background",
      "background-gradient",
      "dark",
      "depth",
      "teal"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/dark-teal-depth-background.tsx",
    "exportName": "DarkTealDepthBackground",
    "usageSnippet": "import { DarkTealDepthBackground } from \"@/registry/background-gradient/dark-teal-depth-background\";\n\nexport function Example() {\n  return <DarkTealDepthBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "frost-mesh-background",
    "slug": "frost-mesh-background",
    "name": "Frost Mesh",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Cool frost-white mesh with teal and emerald corner washes \u2014 SaaS dashboards, health apps, and minimal product launches.",
    "tags": [
      "background",
      "background-gradient",
      "frost",
      "mesh"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/frost-mesh-background.tsx",
    "exportName": "FrostMeshBackground",
    "usageSnippet": "import { FrostMeshBackground } from \"@/registry/background-gradient/frost-mesh-background\";\n\nexport function Example() {\n  return <FrostMeshBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "halftone-pop-background",
    "slug": "halftone-pop-background",
    "name": "Halftone Pop",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Risograph-style halftone dots in rose, teal, and amber on cream \u2014 posters, zines, and bold creative brands.",
    "tags": [
      "background",
      "background-gradient",
      "halftone",
      "pop"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/halftone-pop-background.tsx",
    "exportName": "HalftonePopBackground",
    "usageSnippet": "import { HalftonePopBackground } from \"@/registry/background-gradient/halftone-pop-background\";\n\nexport function Example() {\n  return <HalftonePopBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "honey-ember-background",
    "slug": "honey-ember-background",
    "name": "Honey Ember",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Cozy aurora glow in honey, amber, ember orange, and soft rose over warm ivory \u2014 food, bakery, and autumn campaigns.",
    "tags": [
      "background",
      "background-gradient",
      "ember",
      "honey"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/honey-ember-background.tsx",
    "exportName": "HoneyEmberBackground",
    "usageSnippet": "import { HoneyEmberBackground } from \"@/registry/background-gradient/honey-ember-background\";\n\nexport function Example() {\n  return <HoneyEmberBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ink-wash-background",
    "slug": "ink-wash-background",
    "name": "Ink Wash",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Minimal sumi-e ink clouds in soft stone gray on warm paper \u2014 galleries, studios, and calm editorial layouts.",
    "tags": [
      "background",
      "background-gradient",
      "ink",
      "wash"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/ink-wash-background.tsx",
    "exportName": "InkWashBackground",
    "usageSnippet": "import { InkWashBackground } from \"@/registry/background-gradient/ink-wash-background\";\n\nexport function Example() {\n  return <InkWashBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "linen-weave-background",
    "slug": "linen-weave-background",
    "name": "Linen Weave",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Warm editorial linen with crosshatch weave, soft paper grain, and a gentle vignette \u2014 portfolios, magazines, and craft-brand pages.",
    "tags": [
      "background",
      "background-gradient",
      "linen",
      "weave"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/linen-weave-background.tsx",
    "exportName": "LinenWeaveBackground",
    "usageSnippet": "import { LinenWeaveBackground } from \"@/registry/background-gradient/linen-weave-background\";\n\nexport function Example() {\n  return <LinenWeaveBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "mint-lagoon-background",
    "slug": "mint-lagoon-background",
    "name": "Mint Lagoon",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Cool aurora wash in emerald, teal, cyan, and mint over a fresh white base \u2014 wellness, spa, and clean product launches.",
    "tags": [
      "background",
      "background-gradient",
      "lagoon",
      "mint"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/mint-lagoon-background.tsx",
    "exportName": "MintLagoonBackground",
    "usageSnippet": "import { MintLagoonBackground } from \"@/registry/background-gradient/mint-lagoon-background\";\n\nexport function Example() {\n  return <MintLagoonBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "paper-fold-background",
    "slug": "paper-fold-background",
    "name": "Paper Fold",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Tactile cardstock with a diagonal crease, soft highlight, and shadow \u2014 invitations, stationery, and craft portfolios.",
    "tags": [
      "background",
      "background-gradient",
      "fold",
      "paper"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/paper-fold-background.tsx",
    "exportName": "PaperFoldBackground",
    "usageSnippet": "import { PaperFoldBackground } from \"@/registry/background-gradient/paper-fold-background\";\n\nexport function Example() {\n  return <PaperFoldBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "rain-prism-background",
    "slug": "rain-prism-background",
    "name": "Rain Prism",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Moody rainfall with angled streaks and a soft prism band across the scene \u2014 music, film, and reflective editorial layouts.",
    "tags": [
      "background",
      "background-gradient",
      "prism",
      "rain"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/rain-prism-background.tsx",
    "exportName": "RainPrismBackground",
    "usageSnippet": "import { RainPrismBackground } from \"@/registry/background-gradient/rain-prism-background\";\n\nexport function Example() {\n  return <RainPrismBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sand-drift-background",
    "slug": "sand-drift-background",
    "name": "Sand Drift",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Layered desert dunes in stone and amber tones with fine grain \u2014 travel, hospitality, and calm wellness layouts.",
    "tags": [
      "background",
      "background-gradient",
      "drift",
      "sand"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/sand-drift-background.tsx",
    "exportName": "SandDriftBackground",
    "usageSnippet": "import { SandDriftBackground } from \"@/registry/background-gradient/sand-drift-background\";\n\nexport function Example() {\n  return <SandDriftBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "soft-spotlight-background",
    "slug": "soft-spotlight-background",
    "name": "Soft Spotlight",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Gallery stage light from above with a gentle vignette \u2014 product reveals, keynote heroes, and museum-style layouts.",
    "tags": [
      "background",
      "background-gradient",
      "soft",
      "spotlight"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/soft-spotlight-background.tsx",
    "exportName": "SoftSpotlightBackground",
    "usageSnippet": "import { SoftSpotlightBackground } from \"@/registry/background-gradient/soft-spotlight-background\";\n\nexport function Example() {\n  return <SoftSpotlightBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sunrise-horizon-background",
    "slug": "sunrise-horizon-background",
    "name": "Sunrise Horizon",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Warm dawn sky with peach horizon bands, a soft sun glow, and cool teal lift at the base \u2014 editorial hero sections and landing pages.",
    "tags": [
      "background",
      "background-gradient",
      "horizon",
      "sunrise"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/sunrise-horizon-background.tsx",
    "exportName": "SunriseHorizonBackground",
    "usageSnippet": "import { SunriseHorizonBackground } from \"@/registry/background-gradient/sunrise-horizon-background\";\n\nexport function Example() {\n  return <SunriseHorizonBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sunset-bloom-background",
    "slug": "sunset-bloom-background",
    "name": "Sunset Bloom",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Golden-hour aurora with orange, rose, amber, and sun yellow blooms \u2014 events, photography, and warm brand storytelling.",
    "tags": [
      "background",
      "background-gradient",
      "bloom",
      "sunset"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/sunset-bloom-background.tsx",
    "exportName": "SunsetBloomBackground",
    "usageSnippet": "import { SunsetBloomBackground } from \"@/registry/background-gradient/sunset-bloom-background\";\n\nexport function Example() {\n  return <SunsetBloomBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "terrazzo-fragment-background",
    "slug": "terrazzo-fragment-background",
    "name": "Terrazzo Fragment",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Stone terrazzo base with scattered rose, teal, amber, and clay fragments \u2014 interior brands, caf\u00e9s, and design studios.",
    "tags": [
      "background",
      "background-gradient",
      "fragment",
      "terrazzo"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/terrazzo-fragment-background.tsx",
    "exportName": "TerrazzoFragmentBackground",
    "usageSnippet": "import { TerrazzoFragmentBackground } from \"@/registry/background-gradient/terrazzo-fragment-background\";\n\nexport function Example() {\n  return <TerrazzoFragmentBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "tropical-tide-background",
    "slug": "tropical-tide-background",
    "name": "Tropical Tide",
    "category": "background-gradient",
    "referenceCategory": "background-gradient",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Vibrant aurora wash in turquoise, lime, sky blue, and sea green \u2014 travel, resorts, and summer product drops.",
    "tags": [
      "background",
      "background-gradient",
      "tide",
      "tropical"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-gradient/tropical-tide-background.tsx",
    "exportName": "TropicalTideBackground",
    "usageSnippet": "import { TropicalTideBackground } from \"@/registry/background-gradient/tropical-tide-background\";\n\nexport function Example() {\n  return <TropicalTideBackground />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "diagonal-box-pattern",
    "slug": "diagonal-box-pattern",
    "name": "Diagonal Box",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Classic 45\u00b0 hairline hatch on white \u2014 the same quiet stage used across marketing mockups and component previews.",
    "tags": [
      "background-pattern",
      "box",
      "diagonal",
      "pattern"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-pattern/diagonal-box-pattern.tsx",
    "exportName": "DiagonalBoxPattern",
    "usageSnippet": "import { DiagonalBoxPattern } from \"@/registry/background-pattern/diagonal-box-pattern\";\n\nexport function Example() {\n  return <DiagonalBoxPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dot-grid-pattern",
    "slug": "dot-grid-pattern",
    "name": "Dot Grid",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Soft dotted grid on neutral paper \u2014 watch mockup stages, device demos, and minimal product sections.",
    "tags": [
      "background-pattern",
      "dot",
      "grid",
      "pattern"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/background-pattern/dot-grid-pattern.tsx",
    "exportName": "DotGridPattern",
    "usageSnippet": "import { DotGridPattern } from \"@/registry/background-pattern/dot-grid-pattern\";\n\nexport function Example() {\n  return <DotGridPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "fine-grain-pattern",
    "slug": "fine-grain-pattern",
    "name": "Fine Grain",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Micro dot grain for a film-paper feel \u2014 hero backgrounds that need texture without competing with content.",
    "tags": [
      "background-pattern",
      "fine",
      "grain",
      "pattern"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-pattern/fine-grain-pattern.tsx",
    "exportName": "FineGrainPattern",
    "usageSnippet": "import { FineGrainPattern } from \"@/registry/background-pattern/fine-grain-pattern\";\n\nexport function Example() {\n  return <FineGrainPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "graph-paper-pattern",
    "slug": "graph-paper-pattern",
    "name": "Graph Paper",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Clean square grid for sketches, wireframes, and planning boards \u2014 subtle ink lines on white.",
    "tags": [
      "background-pattern",
      "graph",
      "paper",
      "pattern"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-pattern/graph-paper-pattern.tsx",
    "exportName": "GraphPaperPattern",
    "usageSnippet": "import { GraphPaperPattern } from \"@/registry/background-pattern/graph-paper-pattern\";\n\nexport function Example() {\n  return <GraphPaperPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "line-grid-pattern",
    "slug": "line-grid-pattern",
    "name": "Line Grid",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Horizontal ruled lines with a soft paper gradient \u2014 editorial layouts, docs, and notebook-style sections.",
    "tags": [
      "background-pattern",
      "grid",
      "line",
      "pattern"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-pattern/line-grid-pattern.tsx",
    "exportName": "LineGridPattern",
    "usageSnippet": "import { LineGridPattern } from \"@/registry/background-pattern/line-grid-pattern\";\n\nexport function Example() {\n  return <LineGridPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "reverse-diagonal-box-pattern",
    "slug": "reverse-diagonal-box-pattern",
    "name": "Reverse Diagonal Box",
    "category": "background-pattern",
    "referenceCategory": "background-pattern",
    "taxonomyGroup": "H. Backgrounds",
    "description": "Mirrored 45\u00b0 hairline hatch \u2014 same quiet stage as Diagonal Box, rotated right to left for visual variety.",
    "tags": [
      "background-pattern",
      "box",
      "diagonal",
      "pattern",
      "reverse"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/background-pattern/reverse-diagonal-box-pattern.tsx",
    "exportName": "ReverseDiagonalBoxPattern",
    "usageSnippet": "import { ReverseDiagonalBoxPattern } from \"@/registry/background-pattern/reverse-diagonal-box-pattern\";\n\nexport function Example() {\n  return <ReverseDiagonalBoxPattern />;\n}",
    "controls": [
      "height",
      "intensity",
      "animated"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "3d-button",
    "slug": "3d-button",
    "name": "Tactile 3D",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Universal 3D button with tactile keycap shadows \u2014 pass any children (label, icon + label). Variants: solid, soft, muted. Sizes: sm, md, lg, icon. Press sinks the key in.",
    "tags": [
      "button",
      "buttons"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/3d-button.tsx",
    "exportName": "ThreeDButton",
    "usageSnippet": "import { ThreeDButton } from \"@/registry/buttons/3d-button\";\n\nexport function Example() {\n  return <ThreeDButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "3d-icon-button",
    "slug": "3d-icon-button",
    "name": "Tactile 3D Icon",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Square 3D icon button \u2014 pass any icon as children and a required label for accessibility. Same solid / soft / muted materials as ThreeDButton.",
    "tags": [
      "button",
      "buttons",
      "icon"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/3d-icon-button.tsx",
    "exportName": "ThreeDIconButton",
    "usageSnippet": "import { ThreeDIconButton } from \"@/registry/buttons/3d-icon-button\";\n\nexport function Example() {\n  return <ThreeDIconButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "add-to-cart-button",
    "slug": "add-to-cart-button",
    "name": "Add to Cart",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Raised 3D add-to-cart key that sinks in while adding, with gentle label crossfades, then pops back up in a solid emerald added state before resetting.",
    "tags": [
      "add",
      "button",
      "buttons",
      "cart"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/buttons/add-to-cart-button.tsx",
    "exportName": "AddToCartButton",
    "usageSnippet": "import { AddToCartButton } from \"@/registry/buttons/add-to-cart-button\";\n\nexport function Example() {\n  return <AddToCartButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "bookmark-save-button",
    "slug": "bookmark-save-button",
    "name": "Bookmark Save",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Save for later \u2014 bookmark icon fills amber and label swaps to Saved. Square-ish control for articles and products.",
    "tags": [
      "bookmark",
      "button",
      "buttons",
      "save"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/bookmark-save-button.tsx",
    "exportName": "BookmarkSaveButton",
    "usageSnippet": "import { BookmarkSaveButton } from \"@/registry/buttons/bookmark-save-button\";\n\nexport function Example() {\n  return <BookmarkSaveButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "cinder-latch-button",
    "slug": "cinder-latch-button",
    "name": "Cinder Latch",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Charcoal latch button with a warm ember under-glow, center groove, and face sheen \u2014 built for secure-action CTAs.",
    "tags": [
      "button",
      "buttons",
      "cinder",
      "latch"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": true,
    "filePath": "registry/buttons/cinder-latch-button.tsx",
    "exportName": "CinderLatchButton",
    "usageSnippet": "import { CinderLatchButton } from \"@/registry/buttons/cinder-latch-button\";\n\nexport function Example() {\n  return <CinderLatchButton />;\n}",
    "controls": [
      "defaultChecked",
      "label",
      "accentColor",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "copy-button",
    "slug": "copy-button",
    "name": "Copy to Clipboard",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Copies text to the clipboard and cross-fades the copy icon into a check with a Copied label. Monospace value, resets on its own.",
    "tags": [
      "button",
      "buttons",
      "copy"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/copy-button.tsx",
    "exportName": "CopyButton",
    "usageSnippet": "import { CopyButton } from \"@/registry/buttons/copy-button\";\n\nexport function Example() {\n  return <CopyButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "depth-outline-button",
    "slug": "depth-outline-button",
    "name": "Depth Outline",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Premium outline button with layered float depth, a soft top lip, and a press-in sink \u2014 secondary CTA that still feels tactile. Pass any children.",
    "tags": [
      "button",
      "buttons",
      "depth",
      "outline"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/depth-outline-button.tsx",
    "exportName": "DepthOutlineButton",
    "usageSnippet": "import { DepthOutlineButton } from \"@/registry/buttons/depth-outline-button\";\n\nexport function Example() {\n  return <DepthOutlineButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dimple-switch",
    "slug": "dimple-switch",
    "name": "Dimple Switch",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Tactile switch with a dimpled knob, metallic track, and amber on-state fill. Hidden checkbox drives the slide \u2014 controlled or uncontrolled.",
    "tags": [
      "buttons",
      "dimple",
      "switch"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": true,
    "filePath": "registry/buttons/dimple-switch.tsx",
    "exportName": "DimpleSwitch",
    "usageSnippet": "import { DimpleSwitch } from \"@/registry/buttons/dimple-switch\";\n\nexport function Example() {\n  return <DimpleSwitch />;\n}",
    "controls": [
      "defaultChecked",
      "label",
      "accentColor",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "download-button",
    "slug": "download-button",
    "name": "Download with States",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Raised 3D download key that sinks while downloading \u2014 arrow morphs to spinner to check \u2014 then pops back up as a solid emerald done state.",
    "tags": [
      "button",
      "buttons",
      "download"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/download-button.tsx",
    "exportName": "DownloadButton",
    "usageSnippet": "import { DownloadButton } from \"@/registry/buttons/download-button\";\n\nexport function Example() {\n  return <DownloadButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "follow-button",
    "slug": "follow-button",
    "name": "Follow Toggle",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Social follow toggle \u2014 dark Follow pill becomes a quiet Following state with a user-check icon. Tap again to unfollow.",
    "tags": [
      "button",
      "buttons",
      "follow"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/follow-button.tsx",
    "exportName": "FollowButton",
    "usageSnippet": "import { FollowButton } from \"@/registry/buttons/follow-button\";\n\nexport function Example() {\n  return <FollowButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "hold-to-delete-button",
    "slug": "hold-to-delete-button",
    "name": "Hold to Delete",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Press and hold as a fill sweeps across; release early to cancel, hold to the end to delete. Prevents accidental destructive taps.",
    "tags": [
      "button",
      "buttons",
      "delete",
      "hold"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/buttons/hold-to-delete-button.tsx",
    "exportName": "HoldToDeleteButton",
    "usageSnippet": "import { HoldToDeleteButton } from \"@/registry/buttons/hold-to-delete-button\";\n\nexport function Example() {\n  return <HoldToDeleteButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "inset-button",
    "slug": "inset-button",
    "name": "Recessed Inset",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Recessed inset button \u2014 looks pressed into the surface. Light or dark variant. Pass any children.",
    "tags": [
      "button",
      "buttons",
      "inset"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/inset-button.tsx",
    "exportName": "InsetButton",
    "usageSnippet": "import { InsetButton } from \"@/registry/buttons/inset-button\";\n\nexport function Example() {\n  return <InsetButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "like-button",
    "slug": "like-button",
    "name": "Like Toggle",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Heart toggle that pops and scatters particles on the way up, with a live count. Pill fills rose when active \u2014 no glow, no gradient.",
    "tags": [
      "button",
      "buttons",
      "like"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/like-button.tsx",
    "exportName": "LikeButton",
    "usageSnippet": "import { LikeButton } from \"@/registry/buttons/like-button\";\n\nexport function Example() {\n  return <LikeButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "linen-tab-button",
    "slug": "linen-tab-button",
    "name": "Linen Tab",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Woven linen tab with dashed stitch borders and a soft fold sheen \u2014 warm, editorial, and understated.",
    "tags": [
      "button",
      "buttons",
      "linen",
      "tab"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/linen-tab-button.tsx",
    "exportName": "LinenTabButton",
    "usageSnippet": "import { LinenTabButton } from \"@/registry/buttons/linen-tab-button\";\n\nexport function Example() {\n  return <LinenTabButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "prism-depth-button",
    "slug": "prism-depth-button",
    "name": "Prism Depth",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Dark depth button with a cyan edge flare, rim glow, and layered core veil \u2014 pass any label as children.",
    "tags": [
      "button",
      "buttons",
      "depth",
      "prism"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/prism-depth-button.tsx",
    "exportName": "PrismDepthButton",
    "usageSnippet": "import { PrismDepthButton } from \"@/registry/buttons/prism-depth-button\";\n\nexport function Example() {\n  return <PrismDepthButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "quantity-stepper-button",
    "slug": "quantity-stepper-button",
    "name": "Quantity Stepper",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Inline minus / count / plus control for carts and forms. Clamps between min and max, disables at the edges.",
    "tags": [
      "button",
      "buttons",
      "quantity",
      "stepper"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/quantity-stepper-button.tsx",
    "exportName": "QuantityStepperButton",
    "usageSnippet": "import { QuantityStepperButton } from \"@/registry/buttons/quantity-stepper-button\";\n\nexport function Example() {\n  return <QuantityStepperButton />;\n}",
    "controls": [
      "min",
      "max",
      "initialValue",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "segmented-toggle-button",
    "slug": "segmented-toggle-button",
    "name": "Segmented Control",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "iOS segmented control \u2014 sliding white pill between Day, Week, and Month. Pass your own options array for view modes or filters.",
    "tags": [
      "button",
      "buttons",
      "segmented",
      "toggle"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/segmented-toggle-button.tsx",
    "exportName": "SegmentedToggleButton",
    "usageSnippet": "import { SegmentedToggleButton } from \"@/registry/buttons/segmented-toggle-button\";\n\nexport function Example() {\n  return <SegmentedToggleButton />;\n}",
    "controls": [
      "accentColor",
      "radius"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sheen-pill-button",
    "slug": "sheen-pill-button",
    "name": "Sheen Pill",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Frosted pill with layered shade veil, light band, and rim wire \u2014 hover brightens the sheen and clears the fill. Pass width, height, and highlight to tune the frame.",
    "tags": [
      "button",
      "buttons",
      "pill",
      "sheen"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/sheen-pill-button.tsx",
    "exportName": "SheenPillButton",
    "usageSnippet": "import { SheenPillButton } from \"@/registry/buttons/sheen-pill-button\";\n\nexport function Example() {\n  return <SheenPillButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "slate-chip-switch",
    "slug": "slate-chip-switch",
    "name": "Slate Chip Switch",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Smooth pill chip switch with a white thumb and sky on-state fill \u2014 a cleaner alternative to textured toggles.",
    "tags": [
      "buttons",
      "chip",
      "slate",
      "switch"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/slate-chip-switch.tsx",
    "exportName": "SlateChipSwitch",
    "usageSnippet": "import { SlateChipSwitch } from \"@/registry/buttons/slate-chip-switch\";\n\nexport function Example() {\n  return <SlateChipSwitch />;\n}",
    "controls": [
      "defaultChecked",
      "label",
      "accentColor",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "slide-to-confirm-button",
    "slug": "slide-to-confirm-button",
    "name": "Slide to Confirm",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Drag the knob across the track to commit an action \u2014 snaps back if you release early, locks green when confirmed. Great for irreversible or high-intent actions.",
    "tags": [
      "button",
      "buttons",
      "confirm",
      "slide"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/buttons/slide-to-confirm-button.tsx",
    "exportName": "SlideToConfirmButton",
    "usageSnippet": "import { SlideToConfirmButton } from \"@/registry/buttons/slide-to-confirm-button\";\n\nexport function Example() {\n  return <SlideToConfirmButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "soft-pill-button",
    "slug": "soft-pill-button",
    "name": "Floating Pill",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Floating rounded pill with a soft drop shadow \u2014 light or dark. Pass any children. Nudges down slightly on press.",
    "tags": [
      "button",
      "buttons",
      "pill",
      "soft"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/soft-pill-button.tsx",
    "exportName": "SoftPillButton",
    "usageSnippet": "import { SoftPillButton } from \"@/registry/buttons/soft-pill-button\";\n\nexport function Example() {\n  return <SoftPillButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "soft-ui-button",
    "slug": "soft-ui-button",
    "name": "Neumorphic Soft UI",
    "category": "buttons",
    "referenceCategory": "buttons",
    "taxonomyGroup": "A. Buttons",
    "description": "Universal soft-UI / neumorphic button \u2014 even light and dark shadows. Pass any children. Press flips to an inset look.",
    "tags": [
      "button",
      "buttons",
      "soft"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/buttons/soft-ui-button.tsx",
    "exportName": "SoftUiButton",
    "usageSnippet": "import { SoftUiButton } from \"@/registry/buttons/soft-ui-button\";\n\nexport function Example() {\n  return <SoftUiButton />;\n}",
    "controls": [
      "label",
      "accentColor",
      "radius",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "booking-slot-calendar",
    "slug": "booking-slot-calendar",
    "name": "Booking Slot Calendar",
    "category": "calendar",
    "referenceCategory": "calender",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Appointment booking flow \u2014 week strip on top, time slots below. Unavailable slots are crossed out, tap to book.",
    "tags": [
      "booking",
      "calendar",
      "calender",
      "slot"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/calendar/booking-slot-calendar.tsx",
    "exportName": "BookingSlotCalendar",
    "usageSnippet": "import { BookingSlotCalendar } from \"@/registry/calendar/booking-slot-calendar\";\n\nexport function Example() {\n  return <BookingSlotCalendar />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "date-range-picker",
    "slug": "date-range-picker",
    "name": "Date Range Picker",
    "category": "calendar",
    "referenceCategory": "calender",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Travel-style date range picker \u2014 first tap sets check-in, second sets check-out, days between fill in.",
    "tags": [
      "calendar",
      "calender",
      "date",
      "picker",
      "range"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/calendar/date-range-picker.tsx",
    "exportName": "DateRangePicker",
    "usageSnippet": "import { DateRangePicker } from \"@/registry/calendar/date-range-picker\";\n\nexport function Example() {\n  return <DateRangePicker />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "event-countdown-card",
    "slug": "event-countdown-card",
    "name": "Event Countdown Card",
    "category": "calendar",
    "referenceCategory": "calender",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Live countdown to an event \u2014 days, hours, and minutes update every minute. Editorial typography, no ticker gimmicks.",
    "tags": [
      "calendar",
      "calender",
      "card",
      "countdown",
      "event"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/calendar/event-countdown-card.tsx",
    "exportName": "EventCountdownCard",
    "usageSnippet": "import { EventCountdownCard } from \"@/registry/calendar/event-countdown-card\";\n\nexport function Example() {\n  return <EventCountdownCard />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "month-picker-calendar",
    "slug": "month-picker-calendar",
    "name": "Month Picker Calendar",
    "category": "calendar",
    "referenceCategory": "calender",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Full month picker with prev/next navigation \u2014 tap any day to select it, today gets a quiet ring.",
    "tags": [
      "calendar",
      "calender",
      "month",
      "picker"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/calendar/month-picker-calendar.tsx",
    "exportName": "MonthPickerCalendar",
    "usageSnippet": "import { MonthPickerCalendar } from \"@/registry/calendar/month-picker-calendar\";\n\nexport function Example() {\n  return <MonthPickerCalendar />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "week-strip-calendar",
    "slug": "week-strip-calendar",
    "name": "Week Strip Calendar",
    "category": "calendar",
    "referenceCategory": "calender",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Horizontal week strip for booking and scheduling apps \u2014 arrow through weeks, tap a day to select.",
    "tags": [
      "calendar",
      "calender",
      "strip",
      "week"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/calendar/week-strip-calendar.tsx",
    "exportName": "WeekStripCalendar",
    "usageSnippet": "import { WeekStripCalendar } from \"@/registry/calendar/week-strip-calendar\";\n\nexport function Example() {\n  return <WeekStripCalendar />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "app-dock",
    "slug": "app-dock",
    "name": "App Dock",
    "category": "docks",
    "referenceCategory": "docks",
    "taxonomyGroup": "F. Navigation and Docks",
    "description": "Bottom app launcher dock matching MacDock shell, spacing, and hover lift \u2014 with active state and optional labels.",
    "tags": [
      "app",
      "dock",
      "docks"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/docks/app-dock.tsx",
    "exportName": "AppDock",
    "usageSnippet": "import { AppDock } from \"@/registry/docks/app-dock\";\n\nexport function Example() {\n  return <AppDock />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "editor-tool-dock",
    "slug": "editor-tool-dock",
    "name": "Editor Tool Dock",
    "category": "docks",
    "referenceCategory": "docks",
    "taxonomyGroup": "F. Navigation and Docks",
    "description": "Vertical editor tool dock using MacDock tile size, padding, and ease-smooth hover scale.",
    "tags": [
      "dock",
      "docks",
      "editor",
      "tool"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/docks/editor-tool-dock.tsx",
    "exportName": "EditorToolDock",
    "usageSnippet": "import { EditorToolDock } from \"@/registry/docks/editor-tool-dock\";\n\nexport function Example() {\n  return <EditorToolDock />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "mac-dock",
    "slug": "mac-dock",
    "name": "Mac Dock",
    "category": "docks",
    "referenceCategory": "docks",
    "taxonomyGroup": "F. Navigation and Docks",
    "description": "Frosted macOS-style app dock with smooth hover lift, tooltips, and brand icons \u2014 Tailwind-only, no motion library.",
    "tags": [
      "dock",
      "docks",
      "mac"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/docks/mac-dock.tsx",
    "exportName": "MacDock",
    "usageSnippet": "import { MacDock } from \"@/registry/docks/mac-dock\";\n\nexport function Example() {\n  return <MacDock />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "presence-dock",
    "slug": "presence-dock",
    "name": "Presence Dock",
    "category": "docks",
    "referenceCategory": "docks",
    "taxonomyGroup": "F. Navigation and Docks",
    "description": "Collaborator presence dock with MacDock-sized avatar tiles and expandable member list.",
    "tags": [
      "dock",
      "docks",
      "presence"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/docks/presence-dock.tsx",
    "exportName": "PresenceDock",
    "usageSnippet": "import { PresenceDock } from \"@/registry/docks/presence-dock\";\n\nexport function Example() {\n  return <PresenceDock />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "spotlight-bar",
    "slug": "spotlight-bar",
    "name": "Spotlight Bar",
    "category": "docks",
    "referenceCategory": "docks",
    "taxonomyGroup": "F. Navigation and Docks",
    "description": "Spotlight-style command search in the frosted dock shell \u2014 keyboard nav and suggestions.",
    "tags": [
      "bar",
      "docks",
      "spotlight"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/docks/spotlight-bar.tsx",
    "exportName": "SpotlightBar",
    "usageSnippet": "import { SpotlightBar } from \"@/registry/docks/spotlight-bar\";\n\nexport function Example() {\n  return <SpotlightBar />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "file-menu",
    "slug": "file-menu",
    "name": "File Menu",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Folder icon you can right-click or tap to open a centered action menu \u2014 edit, duplicate, pin, move, delete. Keyboard-friendly item hints included.",
    "tags": [
      "dropdowns",
      "file",
      "menu"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/file-menu.tsx",
    "exportName": "FileMenu",
    "usageSnippet": "import { FileMenu } from \"@/registry/dropdowns/file-menu\";\n\nexport function Example() {\n  return <FileMenu />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "filter-sort",
    "slug": "filter-sort",
    "name": "Filter Sort",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Native select-style box \u2014 dropdown is flush below the trigger with matching width and a left-border active state.",
    "tags": [
      "dropdowns",
      "filter",
      "sort"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/filter-sort.tsx",
    "exportName": "FilterSort",
    "usageSnippet": "import { FilterSort } from \"@/registry/dropdowns/filter-sort\";\n\nexport function Example() {\n  return <FilterSort />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "kebab-actions",
    "slug": "kebab-actions",
    "name": "Kebab Actions",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "List row that expands inline \u2014 actions open inside the same card so widths always align.",
    "tags": [
      "actions",
      "dropdowns",
      "kebab"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/kebab-actions.tsx",
    "exportName": "KebabActions",
    "usageSnippet": "import { KebabActions } from \"@/registry/dropdowns/kebab-actions\";\n\nexport function Example() {\n  return <KebabActions />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "notification",
    "slug": "notification",
    "name": "Notification",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Square bell trigger with a gray inset tray \u2014 each notification is a small bordered card inside the panel.",
    "tags": [
      "dropdowns",
      "notification"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/notification.tsx",
    "exportName": "NotificationMenu",
    "usageSnippet": "import { NotificationMenu } from \"@/registry/dropdowns/notification\";\n\nexport function Example() {\n  return <NotificationMenu />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "share-menu",
    "slug": "share-menu",
    "name": "Share Menu",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Square icon trigger opens a horizontal brand rail \u2014 four social tiles in a row plus a full-width copy button.",
    "tags": [
      "dropdowns",
      "menu",
      "share"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/share-menu.tsx",
    "exportName": "ShareMenu",
    "usageSnippet": "import { ShareMenu } from \"@/registry/dropdowns/share-menu\";\n\nexport function Example() {\n  return <ShareMenu />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "user-menu",
    "slug": "user-menu",
    "name": "User Menu",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Account pill with avatar, name, and email that opens into profile, settings, messages, and sign out. The header dropdown every SaaS app needs, with keyboard shortcut labels.",
    "tags": [
      "dropdowns",
      "menu",
      "user"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/user-menu.tsx",
    "exportName": "UserMenu",
    "usageSnippet": "import { UserMenu } from \"@/registry/dropdowns/user-menu\";\n\nexport function Example() {\n  return <UserMenu />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "workspace-switcher",
    "slug": "workspace-switcher",
    "name": "Workspace Switcher",
    "category": "dropdowns",
    "referenceCategory": "dropdowns",
    "taxonomyGroup": "L. Dropdowns and Menus",
    "description": "Rectangular org bar that expands inline \u2014 workspace list opens inside the same bordered box, not a floating panel.",
    "tags": [
      "dropdowns",
      "switcher",
      "workspace"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/dropdowns/workspace-switcher.tsx",
    "exportName": "WorkspaceSwitcher",
    "usageSnippet": "import { WorkspaceSwitcher } from \"@/registry/dropdowns/workspace-switcher\";\n\nexport function Example() {\n  return <WorkspaceSwitcher />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "event-ticket",
    "slug": "event-ticket",
    "name": "Event Ticket",
    "category": "event",
    "referenceCategory": "event",
    "taxonomyGroup": "S. Calendars and Events",
    "description": "Perforated event ticket with a cover-image date block and VIP pass details on the right. Concert, conference, or launch night \u2014 same component.",
    "tags": [
      "event",
      "ticket"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/event/event-ticket.tsx",
    "exportName": "EventTicketCard",
    "usageSnippet": "import { EventTicketCard } from \"@/registry/event/event-ticket\";\n\nexport function Example() {\n  return <EventTicketCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ink-stamp-document",
    "slug": "ink-stamp-document",
    "name": "Ink Stamp Document",
    "category": "files",
    "referenceCategory": "files",
    "taxonomyGroup": "P. Files",
    "description": "Paper filing card with reference metadata and a rotated approval stamp \u2014 contracts, invoices, and admin dashboards.",
    "tags": [
      "document",
      "files",
      "ink",
      "stamp"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/files/ink-stamp-document.tsx",
    "exportName": "InkStampDocumentCard",
    "usageSnippet": "import { InkStampDocumentCard } from \"@/registry/files/ink-stamp-document\";\n\nexport function Example() {\n  return <InkStampDocumentCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "stacked-folder-card",
    "slug": "stacked-folder-card",
    "name": "Stacked Folder Card",
    "category": "files",
    "referenceCategory": "files",
    "taxonomyGroup": "P. Files",
    "description": "Three stacked folder cards with thick white borders and smooth hover rotation \u2014 back and middle peeks bring any card to the front.",
    "tags": [
      "card",
      "files",
      "folder",
      "stacked"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/files/stacked-folder-card.tsx",
    "exportName": "StackedFolderCard",
    "usageSnippet": "import { StackedFolderCard } from \"@/registry/files/stacked-folder-card\";\n\nexport function Example() {\n  return <StackedFolderCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "opensource-folder-tab-card",
    "slug": "opensource-folder-tab-card",
    "name": "Opensource Folder Tab Card",
    "category": "folder",
    "referenceCategory": "folder",
    "taxonomyGroup": "P. Files",
    "description": "Folder tab card with black frame, top-half image, and dark panel showing library stats. Opensource App branding by default.",
    "tags": [
      "card",
      "folder",
      "opensource",
      "tab"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/folder/opensource-folder-tab-card.tsx",
    "exportName": "OpensourceFolderTabCard",
    "usageSnippet": "import { OpensourceFolderTabCard } from \"@/registry/folder/opensource-folder-tab-card\";\n\nexport function Example() {\n  return <OpensourceFolderTabCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "contact-form",
    "slug": "contact-form",
    "name": "Contact Form",
    "category": "forms",
    "referenceCategory": "forms",
    "taxonomyGroup": "C. Forms",
    "description": "Contact form with honeypot spam guard, character count, field validation, loading state, and success confirmation screen.",
    "tags": [
      "contact",
      "form",
      "forms"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/forms/contact-form.tsx",
    "exportName": "ContactForm",
    "usageSnippet": "import { ContactForm } from \"@/registry/forms/contact-form\";\n\nexport function Example() {\n  return <ContactForm />;\n}",
    "controls": [
      "title",
      "submitLabel",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "forgot-password-form",
    "slug": "forgot-password-form",
    "name": "Forgot Password Form",
    "category": "forms",
    "referenceCategory": "forms",
    "taxonomyGroup": "C. Forms",
    "description": "Password reset request form with email validation, loading state, success screen, and back-to-login navigation.",
    "tags": [
      "forgot",
      "form",
      "forms",
      "password"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/forms/forgot-password-form.tsx",
    "exportName": "ForgotPasswordForm",
    "usageSnippet": "import { ForgotPasswordForm } from \"@/registry/forms/forgot-password-form\";\n\nexport function Example() {\n  return <ForgotPasswordForm />;\n}",
    "controls": [
      "title",
      "submitLabel",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "login-form",
    "slug": "login-form",
    "name": "Login Form",
    "category": "forms",
    "referenceCategory": "forms",
    "taxonomyGroup": "C. Forms",
    "description": "Production login form with email/password validation, remember me, show password, loading state, and forgot-password link.",
    "tags": [
      "form",
      "forms",
      "login"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/forms/login-form.tsx",
    "exportName": "LoginForm",
    "usageSnippet": "import { LoginForm } from \"@/registry/forms/login-form\";\n\nexport function Example() {\n  return <LoginForm />;\n}",
    "controls": [
      "title",
      "submitLabel",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "newsletter-form",
    "slug": "newsletter-form",
    "name": "Newsletter Form",
    "category": "forms",
    "referenceCategory": "forms",
    "taxonomyGroup": "C. Forms",
    "description": "Email subscribe form with inline button, validation, privacy note, and inline success message \u2014 built for footers and landing pages.",
    "tags": [
      "form",
      "forms",
      "newsletter"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/forms/newsletter-form.tsx",
    "exportName": "NewsletterForm",
    "usageSnippet": "import { NewsletterForm } from \"@/registry/forms/newsletter-form\";\n\nexport function Example() {\n  return <NewsletterForm />;\n}",
    "controls": [
      "title",
      "submitLabel",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "signup-form",
    "slug": "signup-form",
    "name": "Signup Form",
    "category": "forms",
    "referenceCategory": "forms",
    "taxonomyGroup": "C. Forms",
    "description": "Registration form with name, email, password strength rules, confirm password match, and required terms acceptance.",
    "tags": [
      "form",
      "forms",
      "signup"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/forms/signup-form.tsx",
    "exportName": "SignupForm",
    "usageSnippet": "import { SignupForm } from \"@/registry/forms/signup-form\";\n\nexport function Example() {\n  return <SignupForm />;\n}",
    "controls": [
      "title",
      "submitLabel",
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "circle-cut-frame",
    "slug": "circle-cut-frame",
    "name": "Circle Cut Frame",
    "category": "frames",
    "referenceCategory": "frames",
    "taxonomyGroup": "Q. Frames and Decorations",
    "description": "Ticket-style frame with circle-cut edges on all sides \u2014 defaults to white; pass width, height, frameColor, and any image, video, or content as children.",
    "tags": [
      "circle",
      "cut",
      "frame",
      "frames"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/frames/circle-cut-frame.tsx",
    "exportName": "CircleCutFrame",
    "usageSnippet": "import { CircleCutFrame } from \"@/registry/frames/circle-cut-frame\";\n\nexport function Example() {\n  return <CircleCutFrame />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "hard-shadow-polaroid-frame",
    "slug": "hard-shadow-polaroid-frame",
    "name": "Hard Shadow Polaroid Frame",
    "category": "frames",
    "referenceCategory": "frames",
    "taxonomyGroup": "Q. Frames and Decorations",
    "description": "Polaroid frame with a crisp inner border, thick caption chin, and hard offset shadow \u2014 pass caption and any image or video as children.",
    "tags": [
      "frame",
      "frames",
      "hard",
      "polaroid",
      "shadow"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/frames/hard-shadow-polaroid-frame.tsx",
    "exportName": "HardShadowPolaroidFrame",
    "usageSnippet": "import { HardShadowPolaroidFrame } from \"@/registry/frames/hard-shadow-polaroid-frame\";\n\nexport function Example() {\n  return <HardShadowPolaroidFrame />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sticky-note-polaroid-frame",
    "slug": "sticky-note-polaroid-frame",
    "name": "Sticky Note Polaroid Frame",
    "category": "frames",
    "referenceCategory": "frames",
    "taxonomyGroup": "Q. Frames and Decorations",
    "description": "Polaroid-style frame with a paper-clipped sticky note overlay \u2014 pass noteHeader, noteBody, noteFooter, and any image or video as children.",
    "tags": [
      "frame",
      "frames",
      "note",
      "polaroid",
      "sticky"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/frames/sticky-note-polaroid-frame.tsx",
    "exportName": "StickyNotePolaroidFrame",
    "usageSnippet": "import { StickyNotePolaroidFrame } from \"@/registry/frames/sticky-note-polaroid-frame\";\n\nexport function Example() {\n  return <StickyNotePolaroidFrame />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "transform-box-frame",
    "slug": "transform-box-frame",
    "name": "Transform Box Frame",
    "category": "frames",
    "referenceCategory": "frames",
    "taxonomyGroup": "Q. Frames and Decorations",
    "description": "Design-tool bounding box with separate line and handle colors \u2014 defaults to all black; pass lineColor and handleColor for dual-tone frames.",
    "tags": [
      "box",
      "frame",
      "frames",
      "transform"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/frames/transform-box-frame.tsx",
    "exportName": "TransformBoxFrame",
    "usageSnippet": "import { TransformBoxFrame } from \"@/registry/frames/transform-box-frame\";\n\nexport function Example() {\n  return <TransformBoxFrame />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "transform-plus-frame",
    "slug": "transform-plus-frame",
    "name": "Transform Plus Frame",
    "category": "frames",
    "referenceCategory": "frames",
    "taxonomyGroup": "Q. Frames and Decorations",
    "description": "Bounding box with plus corner handles \u2014 thicker handle strokes than border lines. Defaults to all black; pass lineColor and handleColor for dual-tone frames.",
    "tags": [
      "frame",
      "frames",
      "plus",
      "transform"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/frames/transform-plus-frame.tsx",
    "exportName": "TransformPlusFrame",
    "usageSnippet": "import { TransformPlusFrame } from \"@/registry/frames/transform-plus-frame\";\n\nexport function Example() {\n  return <TransformPlusFrame />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "film-strip",
    "slug": "film-strip",
    "name": "Film Strip",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Horizontal 35mm strip with sprocket holes and multiple frames. Roll label up top \u2014 great for photo galleries and vintage layouts.",
    "tags": [
      "film",
      "gallery",
      "strip"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/film-strip.tsx",
    "exportName": "FilmStripGallery",
    "usageSnippet": "import { FilmStripGallery } from \"@/registry/gallery/film-strip\";\n\nexport function Example() {\n  return <FilmStripGallery />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "gallery-grid",
    "slug": "gallery-grid",
    "name": "Gallery Grid",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Album preview with title, subtitle, and a three-cell photo grid \u2014 last cell shows a +N overflow count. Portfolio and gallery index pages.",
    "tags": [
      "gallery",
      "grid"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/gallery-grid.tsx",
    "exportName": "GalleryGridCard",
    "usageSnippet": "import { GalleryGridCard } from \"@/registry/gallery/gallery-grid\";\n\nexport function Example() {\n  return <GalleryGridCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "gallery-wall",
    "slug": "gallery-wall",
    "name": "Gallery Wall",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Gallery wall mat with cream matting, artwork preview, and caption block \u2014 clean exhibition styling.",
    "tags": [
      "gallery",
      "wall"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/gallery-wall.tsx",
    "exportName": "GalleryWallCard",
    "usageSnippet": "import { GalleryWallCard } from \"@/registry/gallery/gallery-wall\";\n\nexport function Example() {\n  return <GalleryWallCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "glass-overlay-image",
    "slug": "glass-overlay-image",
    "name": "Glass Overlay Image",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Full-bleed photo with frosted bottom panel \u2014 location, title, saved avatars, and Explore CTA. Like and share buttons float top-right.",
    "tags": [
      "gallery",
      "glass",
      "image",
      "overlay"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/glass-overlay-image.tsx",
    "exportName": "GlassOverlayImageCard",
    "usageSnippet": "import { GlassOverlayImageCard } from \"@/registry/gallery/glass-overlay-image\";\n\nexport function Example() {\n  return <GlassOverlayImageCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "museum-placard",
    "slug": "museum-placard",
    "name": "Museum Placard",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Gallery exhibition label that flips to reveal curator notes and acquisition details. Art portfolios and culture sites love this interaction.",
    "tags": [
      "gallery",
      "museum",
      "placard"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/museum-placard.tsx",
    "exportName": "MuseumPlacardCard",
    "usageSnippet": "import { MuseumPlacardCard } from \"@/registry/gallery/museum-placard\";\n\nexport function Example() {\n  return <MuseumPlacardCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "photo-album",
    "slug": "photo-album",
    "name": "Photo Album",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Swipeable square photo carousel with place and date caption plus dot indicators. Swap in your own photos and tell a travel story.",
    "tags": [
      "album",
      "gallery",
      "photo"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/photo-album.tsx",
    "exportName": "PhotoAlbumCarousel",
    "usageSnippet": "import { PhotoAlbumCarousel } from \"@/registry/gallery/photo-album\";\n\nexport function Example() {\n  return <PhotoAlbumCarousel />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "photo-contact-sheet",
    "slug": "photo-contact-sheet",
    "name": "Photo Contact Sheet",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Film contact sheet with a 2\u00d72 numbered frame grid and roll label header. Photographer portfolio vibes, straight from the darkroom.",
    "tags": [
      "contact",
      "gallery",
      "photo",
      "sheet"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/photo-contact-sheet.tsx",
    "exportName": "PhotoContactSheet",
    "usageSnippet": "import { PhotoContactSheet } from \"@/registry/gallery/photo-contact-sheet\";\n\nexport function Example() {\n  return <PhotoContactSheet />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "polaroid-image",
    "slug": "polaroid-image",
    "name": "Polaroid Image",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Classic white polaroid with photo, caption, and date \u2014 slight tilt that straightens on hover. Nostalgic without feeling like a filter preset.",
    "tags": [
      "gallery",
      "image",
      "polaroid"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/polaroid-image.tsx",
    "exportName": "PolaroidImageCard",
    "usageSnippet": "import { PolaroidImageCard } from \"@/registry/gallery/polaroid-image\";\n\nexport function Example() {\n  return <PolaroidImageCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "slow-living-polaroid",
    "slug": "slow-living-polaroid",
    "name": "Slow Living Polaroid",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Dark editorial layout with a taped, tilted polaroid and lowercase lifestyle copy. Slow living, coffee brands, quiet product launches.",
    "tags": [
      "gallery",
      "living",
      "polaroid",
      "slow"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/slow-living-polaroid.tsx",
    "exportName": "SlowLivingPolaroid",
    "usageSnippet": "import { SlowLivingPolaroid } from \"@/registry/gallery/slow-living-polaroid\";\n\nexport function Example() {\n  return <SlowLivingPolaroid />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "stamp-postcard",
    "slug": "stamp-postcard",
    "name": "Stamp Postcard",
    "category": "gallery",
    "referenceCategory": "gallery",
    "taxonomyGroup": "N. Gallery and Media",
    "description": "Vintage postcard with landscape photo, postage stamp overlay, handwritten message, and posted-from address. Travel and lifestyle brands love this one.",
    "tags": [
      "gallery",
      "postcard",
      "stamp"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/gallery/stamp-postcard.tsx",
    "exportName": "StampPostcard",
    "usageSnippet": "import { StampPostcard } from \"@/registry/gallery/stamp-postcard\";\n\nexport function Example() {\n  return <StampPostcard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "checkbox-field-input",
    "slug": "checkbox-field-input",
    "name": "Checkbox Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Accessible checkbox with custom mark, inline label, hint, and error. Controlled or uncontrolled checked state.",
    "tags": [
      "checkbox",
      "field",
      "input",
      "inputs"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/checkbox-field-input.tsx",
    "exportName": "CheckboxFieldInput",
    "usageSnippet": "import { CheckboxFieldInput } from \"@/registry/inputs/checkbox-field-input\";\n\nexport function Example() {\n  return <CheckboxFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "combobox-field-input",
    "slug": "combobox-field-input",
    "name": "Combobox Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Searchable combobox with filtered listbox, keyboard navigation, click-outside close, and hidden field for form posts.",
    "tags": [
      "combobox",
      "field",
      "input",
      "inputs"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/combobox-field-input.tsx",
    "exportName": "ComboboxFieldInput",
    "usageSnippet": "import { ComboboxFieldInput } from \"@/registry/inputs/combobox-field-input\";\n\nexport function Example() {\n  return <ComboboxFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "date-field-input",
    "slug": "date-field-input",
    "name": "Date Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Custom calendar popover with month navigation, today shortcut, min/max limits, and styled day grid \u2014 no native browser picker.",
    "tags": [
      "date",
      "field",
      "input",
      "inputs"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/date-field-input.tsx",
    "exportName": "DateFieldInput",
    "usageSnippet": "import { DateFieldInput } from \"@/registry/inputs/date-field-input\";\n\nexport function Example() {\n  return <DateFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "file-upload-field-input",
    "slug": "file-upload-field-input",
    "name": "File Upload Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Card-style file upload with drag-and-drop zone, browse button, format/size hints, typed file rows, and remove actions.",
    "tags": [
      "field",
      "file",
      "input",
      "inputs",
      "upload"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/file-upload-field-input.tsx",
    "exportName": "FileUploadFieldInput",
    "usageSnippet": "import { FileUploadFieldInput } from \"@/registry/inputs/file-upload-field-input\";\n\nexport function Example() {\n  return <FileUploadFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "floating-label-field-input",
    "slug": "floating-label-field-input",
    "name": "Floating Label Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Outlined floating label that rests on the border notch when focused or filled \u2014 matches Material-style fields with autofill detection.",
    "tags": [
      "field",
      "floating",
      "input",
      "inputs",
      "label"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/floating-label-field-input.tsx",
    "exportName": "FloatingLabelFieldInput",
    "usageSnippet": "import { FloatingLabelFieldInput } from \"@/registry/inputs/floating-label-field-input\";\n\nexport function Example() {\n  return <FloatingLabelFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "input-group-field",
    "slug": "input-group-field",
    "name": "Input Group Field",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Grouped input with prefix and suffix slots \u2014 URLs, currency, units. Wrapper border highlights on focus; inputs use border-only focus with ring-0.",
    "tags": [
      "field",
      "group",
      "input",
      "inputs"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/input-group-field.tsx",
    "exportName": "InputGroupField",
    "usageSnippet": "import { InputGroupField } from \"@/registry/inputs/input-group-field\";\n\nexport function Example() {\n  return <InputGroupField />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "password-field-input",
    "slug": "password-field-input",
    "name": "Password Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Password input with show/hide toggle, hint text, and error state. Keeps autocomplete defaults and accessible visibility control.",
    "tags": [
      "field",
      "input",
      "inputs",
      "password"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/password-field-input.tsx",
    "exportName": "PasswordFieldInput",
    "usageSnippet": "import { PasswordFieldInput } from \"@/registry/inputs/password-field-input\";\n\nexport function Example() {\n  return <PasswordFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "phone-field-input",
    "slug": "phone-field-input",
    "name": "Phone Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Phone field with dial-code prefix and live US-style formatting. Returns raw digits via onChange for validation and API calls.",
    "tags": [
      "field",
      "input",
      "inputs",
      "phone"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/phone-field-input.tsx",
    "exportName": "PhoneFieldInput",
    "usageSnippet": "import { PhoneFieldInput } from \"@/registry/inputs/phone-field-input\";\n\nexport function Example() {\n  return <PhoneFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "radio-group-field-input",
    "slug": "radio-group-field-input",
    "name": "Radio Group Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Card-style radio group for checkout and settings flows. Vertical or horizontal layout, descriptions, and arrow-key navigation.",
    "tags": [
      "field",
      "group",
      "input",
      "inputs",
      "radio"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/radio-group-field-input.tsx",
    "exportName": "RadioGroupFieldInput",
    "usageSnippet": "import { RadioGroupFieldInput } from \"@/registry/inputs/radio-group-field-input\";\n\nexport function Example() {\n  return <RadioGroupFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "search-input",
    "slug": "search-input",
    "name": "Search Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Search field with leading icon and clear button. Controlled or uncontrolled value, hidden native cancel, and keyboard-friendly reset.",
    "tags": [
      "input",
      "inputs",
      "search"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/search-input.tsx",
    "exportName": "SearchInput",
    "usageSnippet": "import { SearchInput } from \"@/registry/inputs/search-input\";\n\nexport function Example() {\n  return <SearchInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "select-field-input",
    "slug": "select-field-input",
    "name": "Select Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Custom listbox select with styled dropdown, keyboard navigation, click-outside close, and hidden input for native form posts.",
    "tags": [
      "field",
      "input",
      "inputs",
      "select"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/select-field-input.tsx",
    "exportName": "SelectFieldInput",
    "usageSnippet": "import { SelectFieldInput } from \"@/registry/inputs/select-field-input\";\n\nexport function Example() {\n  return <SelectFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "switch-field-input",
    "slug": "switch-field-input",
    "name": "Switch Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Toggle switch with role=switch, keyboard support, hidden input for forms, and label/hint/error layout.",
    "tags": [
      "field",
      "input",
      "inputs",
      "switch"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/switch-field-input.tsx",
    "exportName": "SwitchFieldInput",
    "usageSnippet": "import { SwitchFieldInput } from \"@/registry/inputs/switch-field-input\";\n\nexport function Example() {\n  return <SwitchFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "text-field-input",
    "slug": "text-field-input",
    "name": "Text Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Standard labeled text field with hint and error states. Supports all native input types, required marker, disabled, and full a11y wiring.",
    "tags": [
      "field",
      "input",
      "inputs",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/text-field-input.tsx",
    "exportName": "TextFieldInput",
    "usageSnippet": "import { TextFieldInput } from \"@/registry/inputs/text-field-input\";\n\nexport function Example() {\n  return <TextFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "textarea-field-input",
    "slug": "textarea-field-input",
    "name": "Textarea Field Input",
    "category": "inputs",
    "referenceCategory": "inputs",
    "taxonomyGroup": "B. Inputs",
    "description": "Multiline field with live character count, max length guard, resize support, and the same label/hint/error pattern as text fields.",
    "tags": [
      "field",
      "input",
      "inputs",
      "textarea"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/inputs/textarea-field-input.tsx",
    "exportName": "TextareaFieldInput",
    "usageSnippet": "import { TextareaFieldInput } from \"@/registry/inputs/textarea-field-input\";\n\nexport function Example() {\n  return <TextareaFieldInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "apple-hello-loader",
    "slug": "apple-hello-loader",
    "name": "Apple Hello Loader",
    "category": "loaders",
    "referenceCategory": "loaders",
    "taxonomyGroup": "M. Loaders",
    "description": "Apple-style greeting loader that cycles through hello, bonjour, hola, and more with a soft fade. Pass greetings, intervalMs, and fadeMs to tune the loop.",
    "tags": [
      "apple",
      "hello",
      "loader",
      "loaders"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/loaders/apple-hello-loader.tsx",
    "exportName": "AppleHelloLoader",
    "usageSnippet": "import { AppleHelloLoader } from \"@/registry/loaders/apple-hello-loader\";\n\nexport function Example() {\n  return <AppleHelloLoader />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "spin-loader",
    "slug": "spin-loader",
    "name": "Spin Loader",
    "category": "loaders",
    "referenceCategory": "loaders",
    "taxonomyGroup": "M. Loaders",
    "description": "Minimal spinning loader built on a lucide icon \u2014 defaults to Loader, but pass any icon prop. Sizes: sm, md, lg.",
    "tags": [
      "loader",
      "loaders",
      "spin"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/loaders/spin-loader.tsx",
    "exportName": "SpinLoader",
    "usageSnippet": "import { SpinLoader } from \"@/registry/loaders/spin-loader\";\n\nexport function Example() {\n  return <SpinLoader />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "text-loader",
    "slug": "text-loader",
    "name": "Text Loader",
    "category": "loaders",
    "referenceCategory": "loaders",
    "taxonomyGroup": "M. Loaders",
    "description": "Animated text loader with a spinning color orb and staggered letter pulses. Pass text, variant, and textColor to match your UI.",
    "tags": [
      "loader",
      "loaders",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/loaders/text-loader.tsx",
    "exportName": "TextLoader",
    "usageSnippet": "import { TextLoader } from \"@/registry/loaders/text-loader\";\n\nexport function Example() {\n  return <TextLoader />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "apple-watch",
    "slug": "apple-watch",
    "name": "Apple Watch",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "Apple Watch frame with sport band and a rounded display slot for your UI. Pass variant for black, silver, titanium, starlight, blue, gold, or rose finishes.",
    "tags": [
      "apple",
      "mockups",
      "watch"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": true,
    "filePath": "registry/mockups/apple-watch.tsx",
    "exportName": "AppleWatchMockupCard",
    "usageSnippet": "import { AppleWatchMockupCard } from \"@/registry/mockups/apple-watch\";\n\nexport function Example() {\n  return <AppleWatchMockupCard />;\n}",
    "controls": [
      "variant"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "browser",
    "slug": "browser",
    "name": "Apple Browser",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "Desktop browser chrome with traffic lights and a URL bar framing your website screenshot. Pass theme for light, dark, or transparent chrome.",
    "tags": [
      "browser",
      "mockups"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/mockups/browser.tsx",
    "exportName": "BrowserMockupCard",
    "usageSnippet": "import { BrowserMockupCard } from \"@/registry/mockups/browser\";\n\nexport function Example() {\n  return <BrowserMockupCard />;\n}",
    "controls": [
      "theme",
      "urlText"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ipad",
    "slug": "ipad",
    "name": "Apple iPad",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "iPad Air frame with metallic bezel, top-edge buttons, and a full-screen preview slot. Pass variant for space gray, space black, silver, starlight, blue, purple, pink, or yellow finishes. Use visibleRatio to crop from the top, and showCamera to toggle the front camera dot.",
    "tags": [
      "ipad",
      "mockups"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": true,
    "filePath": "registry/mockups/ipad.tsx",
    "exportName": "IpadMockupCard",
    "usageSnippet": "import { IpadMockupCard } from \"@/registry/mockups/ipad\";\n\nexport function Example() {\n  return <IpadMockupCard />;\n}",
    "controls": [
      "variant",
      "showCamera"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ipod",
    "slug": "ipod",
    "name": "Apple iPod",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "Classic iPod frame with a screen slot and click wheel \u2014 silver, black, white, pink, blue, green, or red finishes. Drop any UI into the screen area.",
    "tags": [
      "ipod",
      "mockups"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": true,
    "filePath": "registry/mockups/ipod.tsx",
    "exportName": "IpodMockupCard",
    "usageSnippet": "import { IpodMockupCard } from \"@/registry/mockups/ipod\";\n\nexport function Example() {\n  return <IpodMockupCard />;\n}",
    "controls": [
      "variant"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "laptop",
    "slug": "laptop",
    "name": "Apple Macbook",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "MacBook Pro frame wrapping your screenshot \u2014 black lid and bezel with a gray outer frame and base. Pass variant=\"titanium\" for a titanium outer frame and base.",
    "tags": [
      "laptop",
      "mockups"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/mockups/laptop.tsx",
    "exportName": "LaptopMockupCard",
    "usageSnippet": "import { LaptopMockupCard } from \"@/registry/mockups/laptop\";\n\nexport function Example() {\n  return <LaptopMockupCard />;\n}",
    "controls": [
      "variant"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "phone",
    "slug": "phone",
    "name": "Apple iPhone",
    "category": "mockups",
    "referenceCategory": "mockups",
    "taxonomyGroup": "I. Device Mockups",
    "description": "iPhone 15 Pro frame with Dynamic Island and a full-screen preview slot. Pass variant for purple, orange, white, titanium, or cherry finishes. Use visibleRatio to crop from the top, and showDynamicIsland to toggle the island and camera.",
    "tags": [
      "mockups",
      "phone"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/mockups/phone.tsx",
    "exportName": "PhoneMockupCard",
    "usageSnippet": "import { PhoneMockupCard } from \"@/registry/mockups/phone\";\n\nexport function Example() {\n  return <PhoneMockupCard />;\n}",
    "controls": [
      "variant",
      "showDynamicIsland"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "apple-notification",
    "slug": "apple-notification",
    "name": "Apple Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Frosted iOS notification with app name, sender, message, and avatar \u2014 dismisses with animation and can be triggered again via button.",
    "tags": [
      "apple",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/notifications/apple-notification.tsx",
    "exportName": "AppleNotification",
    "usageSnippet": "import { AppleNotification } from \"@/registry/notifications/apple-notification\";\n\nexport function Example() {\n  return <AppleNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "calendar-reminder-notification",
    "slug": "calendar-reminder-notification",
    "name": "Calendar Reminder Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Calendar reminder on the iOS grid \u2014 red app tile, event name, and time until it starts.",
    "tags": [
      "calendar",
      "notification",
      "notifications",
      "reminder"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/calendar-reminder-notification.tsx",
    "exportName": "CalendarReminderNotification",
    "usageSnippet": "import { CalendarReminderNotification } from \"@/registry/notifications/calendar-reminder-notification\";\n\nexport function Example() {\n  return <CalendarReminderNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "chat-bubble-notification",
    "slug": "chat-bubble-notification",
    "name": "Chat Bubble Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Messenger-style bubble \u2014 small avatar, sender name, rounded message bubble with a flat tail corner.",
    "tags": [
      "bubble",
      "chat",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/chat-bubble-notification.tsx",
    "exportName": "ChatBubbleNotification",
    "usageSnippet": "import { ChatBubbleNotification } from \"@/registry/notifications/chat-bubble-notification\";\n\nexport function Example() {\n  return <ChatBubbleNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "delivery-notification",
    "slug": "delivery-notification",
    "name": "Delivery Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Shipping update \u2014 package icon, delivery status, ETA, and order number in a compact row.",
    "tags": [
      "delivery",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/delivery-notification.tsx",
    "exportName": "DeliveryNotification",
    "usageSnippet": "import { DeliveryNotification } from \"@/registry/notifications/delivery-notification\";\n\nexport function Example() {\n  return <DeliveryNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "deploy-notification",
    "slug": "deploy-notification",
    "name": "Deploy Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Deploy alert on the iOS grid \u2014 Vercel triangle tile, short status line with project, branch, and duration.",
    "tags": [
      "deploy",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/deploy-notification.tsx",
    "exportName": "DeployNotification",
    "usageSnippet": "import { DeployNotification } from \"@/registry/notifications/deploy-notification\";\n\nexport function Example() {\n  return <DeployNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "email-notification",
    "slug": "email-notification",
    "name": "Email Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Mail alert on the iOS grid \u2014 sender avatar, app name header, natural from: subject \u2014 preview body line.",
    "tags": [
      "email",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/email-notification.tsx",
    "exportName": "EmailNotification",
    "usageSnippet": "import { EmailNotification } from \"@/registry/notifications/email-notification\";\n\nexport function Example() {\n  return <EmailNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "incoming-call-notification",
    "slug": "incoming-call-notification",
    "name": "Incoming Call Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Incoming call card \u2014 large avatar, caller name, FaceTime label, Accept and Decline buttons.",
    "tags": [
      "call",
      "incoming",
      "notification",
      "notifications"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/notifications/incoming-call-notification.tsx",
    "exportName": "IncomingCallNotification",
    "usageSnippet": "import { IncomingCallNotification } from \"@/registry/notifications/incoming-call-notification\";\n\nexport function Example() {\n  return <IncomingCallNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "payment-notification",
    "slug": "payment-notification",
    "name": "Payment Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Payment received on the iOS grid \u2014 emerald tile, amount, and sender name.",
    "tags": [
      "notification",
      "notifications",
      "payment"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/payment-notification.tsx",
    "exportName": "PaymentNotification",
    "usageSnippet": "import { PaymentNotification } from \"@/registry/notifications/payment-notification\";\n\nexport function Example() {\n  return <PaymentNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "system-alert",
    "slug": "system-alert",
    "name": "System Alert",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Settings-style iOS alert \u2014 amber app tile, title: description in one natural line. For storage, limits, and warnings.",
    "tags": [
      "alert",
      "notifications",
      "system"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/system-alert.tsx",
    "exportName": "SystemAlert",
    "usageSnippet": "import { SystemAlert } from \"@/registry/notifications/system-alert\";\n\nexport function Example() {\n  return <SystemAlert />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "toast-notification",
    "slug": "toast-notification",
    "name": "Toast Notification",
    "category": "notifications",
    "referenceCategory": "notifications",
    "taxonomyGroup": "G. Notifications",
    "description": "Light snackbar with check icon \u2014 message, undo action, slides up on dismiss. For save confirmations and quick feedback.",
    "tags": [
      "notification",
      "notifications",
      "toast"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/notifications/toast-notification.tsx",
    "exportName": "ToastNotification",
    "usageSnippet": "import { ToastNotification } from \"@/registry/notifications/toast-notification\";\n\nexport function Example() {\n  return <ToastNotification />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "progress-ring",
    "slug": "progress-ring",
    "name": "Progress Ring",
    "category": "others",
    "referenceCategory": "others",
    "taxonomyGroup": "U. Other Components",
    "description": "Animated SVG ring with percentage label and clickable stage rows below. Defaults to Design/Development/Testing \u2014 pass your own milestones.",
    "tags": [
      "others",
      "progress",
      "ring"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/others/progress-ring.tsx",
    "exportName": "ProgressRingCard",
    "usageSnippet": "import { ProgressRingCard } from \"@/registry/others/progress-ring\";\n\nexport function Example() {\n  return <ProgressRingCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "stacked-cards-effect",
    "slug": "stacked-cards-effect",
    "name": "Stacked Cards Effect",
    "category": "others",
    "referenceCategory": "others",
    "taxonomyGroup": "U. Other Components",
    "description": "Three skewed cards fanned behind a front hero card \u2014 hover brings subtle motion. Collection and portfolio layouts with depth, no Three.js required.",
    "tags": [
      "cards",
      "effect",
      "others",
      "stacked"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/others/stacked-cards-effect.tsx",
    "exportName": "StackedCardsEffect",
    "usageSnippet": "import { StackedCardsEffect } from \"@/registry/others/stacked-cards-effect\";\n\nexport function Example() {\n  return <StackedCardsEffect />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "terminal-log",
    "slug": "terminal-log",
    "name": "Terminal Log",
    "category": "others",
    "referenceCategory": "others",
    "taxonomyGroup": "U. Other Components",
    "description": "macOS terminal window with traffic-light dots, colored log lines, blinking cursor, and status footer. Dev tool aesthetic for changelogs or demos.",
    "tags": [
      "log",
      "others",
      "terminal"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/others/terminal-log.tsx",
    "exportName": "TerminalLogWindow",
    "usageSnippet": "import { TerminalLogWindow } from \"@/registry/others/terminal-log\";\n\nexport function Example() {\n  return <TerminalLogWindow />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "thermal-receipt",
    "slug": "thermal-receipt",
    "name": "Thermal Receipt",
    "category": "others",
    "referenceCategory": "others",
    "taxonomyGroup": "U. Other Components",
    "description": "Monospace receipt with line items, tax, total, perforated edges, and a QR footer. Reads like paper from a real register.",
    "tags": [
      "others",
      "receipt",
      "thermal"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/others/thermal-receipt.tsx",
    "exportName": "ThermalReceipt",
    "usageSnippet": "import { ThermalReceipt } from \"@/registry/others/thermal-receipt\";\n\nexport function Example() {\n  return <ThermalReceipt />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "weather-snapshot",
    "slug": "weather-snapshot",
    "name": "Weather Snapshot",
    "category": "others",
    "referenceCategory": "others",
    "taxonomyGroup": "U. Other Components",
    "description": "Compact weather card with temperature, highs/lows, humidity, and wind \u2014 clear or rain variants.",
    "tags": [
      "others",
      "snapshot",
      "weather"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/others/weather-snapshot.tsx",
    "exportName": "WeatherSnapshotWidget",
    "usageSnippet": "import { WeatherSnapshotWidget } from \"@/registry/others/weather-snapshot\";\n\nexport function Example() {\n  return <WeatherSnapshotWidget />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "otp-boxed-input",
    "slug": "otp-boxed-input",
    "name": "Otp Boxed Input",
    "category": "otp",
    "referenceCategory": "otp",
    "taxonomyGroup": "B. Inputs",
    "description": "Full email verification card with icon header, destination text, animated square cells, progress dots, shake-on-error, and resend countdown.",
    "tags": [
      "boxed",
      "input",
      "otp"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/otp/otp-boxed-input.tsx",
    "exportName": "OtpBoxedInput",
    "usageSnippet": "import { OtpBoxedInput } from \"@/registry/otp/otp-boxed-input\";\n\nexport function Example() {\n  return <OtpBoxedInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "otp-underline-input",
    "slug": "otp-underline-input",
    "name": "Otp Underline Input",
    "category": "otp",
    "referenceCategory": "otp",
    "taxonomyGroup": "B. Inputs",
    "description": "Editorial underline OTP with serif heading and animated focus rules. Same edge-case handling as boxed \u2014 typing, delete, paste, and one-time-code autocomplete.",
    "tags": [
      "input",
      "otp",
      "underline"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/otp/otp-underline-input.tsx",
    "exportName": "OtpUnderlineInput",
    "usageSnippet": "import { OtpUnderlineInput } from \"@/registry/otp/otp-underline-input\";\n\nexport function Example() {\n  return <OtpUnderlineInput />;\n}",
    "controls": [
      "label",
      "placeholder",
      "errorMessage",
      "disabled"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "retail-price-tag",
    "slug": "retail-price-tag",
    "name": "Retail Price Tag",
    "category": "pricing",
    "referenceCategory": "pricing",
    "taxonomyGroup": "D. Cards",
    "description": "Hanging store tag with discount badge, sale price, SKU, and barcode stripes. E-commerce editorial and product drops.",
    "tags": [
      "price",
      "pricing",
      "retail",
      "tag"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/pricing/retail-price-tag.tsx",
    "exportName": "RetailPriceTag",
    "usageSnippet": "import { RetailPriceTag } from \"@/registry/pricing/retail-price-tag\";\n\nexport function Example() {\n  return <RetailPriceTag />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "toggle-pricing-cards",
    "slug": "toggle-pricing-cards",
    "name": "Toggle Pricing Cards",
    "category": "pricing",
    "referenceCategory": "pricing",
    "taxonomyGroup": "D. Cards",
    "description": "Monthly and yearly billing toggle that updates three plan cards side by side \u2014 price and feature checklist included. SaaS pricing page, one paste away.",
    "tags": [
      "cards",
      "pricing",
      "toggle"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/pricing/toggle-pricing-cards.tsx",
    "exportName": "TogglePricingCards",
    "usageSnippet": "import { TogglePricingCards } from \"@/registry/pricing/toggle-pricing-cards\";\n\nexport function Example() {\n  return <TogglePricingCards />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "contact-profile",
    "slug": "contact-profile",
    "name": "Contact Profile",
    "category": "profile",
    "referenceCategory": "profile",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Museum placard contact directory \u2014 mono labels, serif name, and typographic rows without icon clutter.",
    "tags": [
      "contact",
      "profile"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/profile/contact-profile.tsx",
    "exportName": "ContactProfileCard",
    "usageSnippet": "import { ContactProfileCard } from \"@/registry/profile/contact-profile\";\n\nexport function Example() {\n  return <ContactProfileCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "editorial-staff-profile",
    "slug": "editorial-staff-profile",
    "name": "Editorial Staff Profile",
    "category": "profile",
    "referenceCategory": "profile",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Numbered editorial roster row with serif name, uppercase role, and a square photo. Built for about pages and team indexes.",
    "tags": [
      "editorial",
      "profile",
      "staff"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/profile/editorial-staff-profile.tsx",
    "exportName": "EditorialStaffProfile",
    "usageSnippet": "import { EditorialStaffProfile } from \"@/registry/profile/editorial-staff-profile\";\n\nexport function Example() {\n  return <EditorialStaffProfile />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "team-member-profile-grid",
    "slug": "team-member-profile-grid",
    "name": "Team Member Profile Grid",
    "category": "profile",
    "referenceCategory": "profile",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Responsive team grid with vertical portrait cards \u2014 section header plus name, role, bio, and profile link per member.",
    "tags": [
      "grid",
      "member",
      "profile",
      "team"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/profile/team-member-profile-grid.tsx",
    "exportName": "TeamMemberProfileGrid",
    "usageSnippet": "import { TeamMemberProfileGrid } from \"@/registry/profile/team-member-profile-grid\";\n\nexport function Example() {\n  return <TeamMemberProfileGrid />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "user-profile",
    "slug": "user-profile",
    "name": "User Profile",
    "category": "profile",
    "referenceCategory": "profile",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Author byline on warm editorial paper \u2014 square portrait, serif name, and text links. Built for personal sites and portfolio sidebars.",
    "tags": [
      "profile",
      "user"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/profile/user-profile.tsx",
    "exportName": "UserProfileByline",
    "usageSnippet": "import { UserProfileByline } from \"@/registry/profile/user-profile\";\n\nexport function Example() {\n  return <UserProfileByline />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "resource-links-panel",
    "slug": "resource-links-panel",
    "name": "Resource Links Panel",
    "category": "resources",
    "referenceCategory": "resources",
    "taxonomyGroup": "U. Other Components",
    "description": "Resource link list with logo, name, description, and domain per row \u2014 same layout as the homepage Resources section. Copy and pass title + items.",
    "tags": [
      "links",
      "panel",
      "resource",
      "resources"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/resources/resource-links-panel.tsx",
    "exportName": "ResourceLinksPanel",
    "usageSnippet": "import { ResourceLinksPanel } from \"@/registry/resources/resource-links-panel\";\n\nexport function Example() {\n  return <ResourceLinksPanel />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "discord-chat",
    "slug": "discord-chat",
    "name": "Discord Chat",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Dark Discord channel with server header, threaded messages, avatars, timestamps, and a send input. Community product mockups in one card.",
    "tags": [
      "chat",
      "discord",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/discord-chat.tsx",
    "exportName": "DiscordChatCard",
    "usageSnippet": "import { DiscordChatCard } from \"@/registry/socials/discord-chat\";\n\nexport function Example() {\n  return <DiscordChatCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "facebook-post",
    "slug": "facebook-post",
    "name": "Facebook Post",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Facebook feed post with reactions, comments, share counts, optional image, and the full action bar. Familiar layout, your content.",
    "tags": [
      "facebook",
      "post",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/facebook-post.tsx",
    "exportName": "FacebookPostCard",
    "usageSnippet": "import { FacebookPostCard } from \"@/registry/socials/facebook-post\";\n\nexport function Example() {\n  return <FacebookPostCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "github-contribution",
    "slug": "github-contribution",
    "name": "Github Contribution",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "GitHub-style contribution heatmap with year selector, total count, and Less/More legend. Pulls real data when you pass a username.",
    "tags": [
      "contribution",
      "github",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/socials/github-contribution.tsx",
    "exportName": "GithubContributionGraph",
    "usageSnippet": "import { GithubContributionGraph } from \"@/registry/socials/github-contribution\";\n\nexport function Example() {\n  return <GithubContributionGraph />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "github-repo",
    "slug": "github-repo",
    "name": "Github Repo",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "GitHub repo card with owner, description, language dot, star/fork counts, and a toggleable Star button. Open source landing pages, simplified.",
    "tags": [
      "github",
      "repo",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/github-repo.tsx",
    "exportName": "GithubRepoCard",
    "usageSnippet": "import { GithubRepoCard } from \"@/registry/socials/github-repo\";\n\nexport function Example() {\n  return <GithubRepoCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "instagram-post",
    "slug": "instagram-post",
    "name": "Instagram Post",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Full Instagram post layout \u2014 header, square image, action icons, like count, caption, and timestamp. Looks native, props for your content.",
    "tags": [
      "instagram",
      "post",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/instagram-post.tsx",
    "exportName": "InstagramPostCard",
    "usageSnippet": "import { InstagramPostCard } from \"@/registry/socials/instagram-post\";\n\nexport function Example() {\n  return <InstagramPostCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "linked-in-post",
    "slug": "linked-in-post",
    "name": "Linked In Post",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "LinkedIn feed post with headline, body text, link preview card, reaction counts, and like/comment/repost/send actions.",
    "tags": [
      "linked",
      "post",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/linked-in-post.tsx",
    "exportName": "LinkedInPostCard",
    "usageSnippet": "import { LinkedInPostCard } from \"@/registry/socials/linked-in-post\";\n\nexport function Example() {\n  return <LinkedInPostCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "linked-in-profile",
    "slug": "linked-in-profile",
    "name": "Linked In Profile",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "LinkedIn profile card with cover photo, avatar, headline, stats, bio, and Connect/Message buttons. Professional social, component-sized.",
    "tags": [
      "linked",
      "profile",
      "socials"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/linked-in-profile.tsx",
    "exportName": "LinkedInProfileCard",
    "usageSnippet": "import { LinkedInProfileCard } from \"@/registry/socials/linked-in-profile\";\n\nexport function Example() {\n  return <LinkedInProfileCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "threads-post",
    "slug": "threads-post",
    "name": "Threads Post",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Threads-style post with avatar thread line, text, optional image, and engagement counts. Like toggles on tap.",
    "tags": [
      "post",
      "socials",
      "threads"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/threads-post.tsx",
    "exportName": "ThreadsPostCard",
    "usageSnippet": "import { ThreadsPostCard } from \"@/registry/socials/threads-post\";\n\nexport function Example() {\n  return <ThreadsPostCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "twitter-post",
    "slug": "twitter-post",
    "name": "Twitter Post",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Tweet card with avatar, handle, timestamp, hashtags, and full engagement row. For social embeds, mockups, or feed previews.",
    "tags": [
      "post",
      "socials",
      "twitter"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/twitter-post.tsx",
    "exportName": "TwitterPostCard",
    "usageSnippet": "import { TwitterPostCard } from \"@/registry/socials/twitter-post\";\n\nexport function Example() {\n  return <TwitterPostCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "twitter-profile",
    "slug": "twitter-profile",
    "name": "Twitter Profile",
    "category": "socials",
    "referenceCategory": "socials",
    "taxonomyGroup": "J. Social Components",
    "description": "Twitter/X profile with cover, avatar, bio, location, website link, and follower counts. Follow button included.",
    "tags": [
      "profile",
      "socials",
      "twitter"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/socials/twitter-profile.tsx",
    "exportName": "TwitterProfileCard",
    "usageSnippet": "import { TwitterProfileCard } from \"@/registry/socials/twitter-profile\";\n\nexport function Example() {\n  return <TwitterProfileCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "customers-table",
    "slug": "customers-table",
    "name": "Customers Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "SaaS customer list with plan, last active, and MRR. Common billing dashboard table.",
    "tags": [
      "customers",
      "table"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/table/customers-table.tsx",
    "exportName": "CustomersTable",
    "usageSnippet": "import { CustomersTable } from \"@/registry/table/customers-table\";\n\nexport function Example() {\n  return <CustomersTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "orders-table",
    "slug": "orders-table",
    "name": "Orders Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "E-commerce orders table \u2014 sort by date, total, or status. The standard admin dashboard orders view.",
    "tags": [
      "orders",
      "table"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/table/orders-table.tsx",
    "exportName": "OrdersTable",
    "usageSnippet": "import { OrdersTable } from \"@/registry/table/orders-table\";\n\nexport function Example() {\n  return <OrdersTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "recent-transactions-table",
    "slug": "recent-transactions-table",
    "name": "Recent Transactions Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "Stripe-style transaction list with positive and negative amounts and simple pagination.",
    "tags": [
      "recent",
      "table",
      "transactions"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/table/recent-transactions-table.tsx",
    "exportName": "RecentTransactionsTable",
    "usageSnippet": "import { RecentTransactionsTable } from \"@/registry/table/recent-transactions-table\";\n\nexport function Example() {\n  return <RecentTransactionsTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "tasks-table",
    "slug": "tasks-table",
    "name": "Tasks Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "Project tasks with checkboxes, assignee avatars, and due dates. Tap to mark complete.",
    "tags": [
      "table",
      "tasks"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/table/tasks-table.tsx",
    "exportName": "TasksTable",
    "usageSnippet": "import { TasksTable } from \"@/registry/table/tasks-table\";\n\nexport function Example() {\n  return <TasksTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "team-members-table",
    "slug": "team-members-table",
    "name": "Team Members Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "Team members with profile photos, email, role, and status. Uses /profile-picture.png and /woman.png avatars.",
    "tags": [
      "members",
      "table",
      "team"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/table/team-members-table.tsx",
    "exportName": "TeamMembersTable",
    "usageSnippet": "import { TeamMembersTable } from \"@/registry/table/team-members-table\";\n\nexport function Example() {\n  return <TeamMembersTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "users-select-table",
    "slug": "users-select-table",
    "name": "Users Select Table",
    "category": "table",
    "referenceCategory": "table",
    "taxonomyGroup": "K. Tables",
    "description": "Bulk-select users table with header checkbox and live selection count. Clean white admin pattern for permissions or exports.",
    "tags": [
      "select",
      "table",
      "users"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/table/users-select-table.tsx",
    "exportName": "UsersSelectTable",
    "usageSnippet": "import { UsersSelectTable } from \"@/registry/table/users-select-table\";\n\nexport function Example() {\n  return <UsersSelectTable />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "cafe-menu-board",
    "slug": "cafe-menu-board",
    "name": "Cafe Menu Board",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Dark chalkboard-style menu with cafe header, item notes, and amber price accents \u2014 hospitality and local brand sites.",
    "tags": [
      "board",
      "cafe",
      "menu",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/cafe-menu-board.tsx",
    "exportName": "CafeMenuBoard",
    "usageSnippet": "import { CafeMenuBoard } from \"@/registry/text/cafe-menu-board\";\n\nexport function Example() {\n  return <CafeMenuBoard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "cinema-ticket",
    "slug": "cinema-ticket",
    "name": "Cinema Ticket",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Split cinema ticket with film title, venue, screen, seats, show time, and a perforated stub. Dark ticket stock that feels printed, not flat.",
    "tags": [
      "cinema",
      "text",
      "ticket"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/cinema-ticket.tsx",
    "exportName": "CinemaTicket",
    "usageSnippet": "import { CinemaTicket } from \"@/registry/text/cinema-ticket\";\n\nexport function Example() {\n  return <CinemaTicket />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "daily-motivation",
    "slug": "daily-motivation",
    "name": "Daily Motivation",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Editorial poster with multi-line headline, flower icon, tilted polaroid, and a GOOD DAY sticker. Morning routine apps and wellness newsletters.",
    "tags": [
      "daily",
      "motivation",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/daily-motivation.tsx",
    "exportName": "DailyMotivationCard",
    "usageSnippet": "import { DailyMotivationCard } from \"@/registry/text/daily-motivation\";\n\nexport function Example() {\n  return <DailyMotivationCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "denim-product-editorial",
    "slug": "denim-product-editorial",
    "name": "Denim Product Editorial",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Fashion editorial with two square photos, rotated callout labels, and uppercase product description. Lookbook energy for apparel and accessories.",
    "tags": [
      "denim",
      "editorial",
      "product",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/denim-product-editorial.tsx",
    "exportName": "DenimProductEditorial",
    "usageSnippet": "import { DenimProductEditorial } from \"@/registry/text/denim-product-editorial\";\n\nexport function Example() {\n  return <DenimProductEditorial />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "drop-cap-editorial",
    "slug": "drop-cap-editorial",
    "name": "Drop Cap Editorial",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Editorial quote block with a large drop-cap letter, body text, and author attribution. Magazine typography without opening InDesign.",
    "tags": [
      "cap",
      "drop",
      "editorial",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/drop-cap-editorial.tsx",
    "exportName": "DropCapEditorial",
    "usageSnippet": "import { DropCapEditorial } from \"@/registry/text/drop-cap-editorial\";\n\nexport function Example() {\n  return <DropCapEditorial />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "editorial-quote",
    "slug": "editorial-quote",
    "name": "Editorial Quote",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Pull quote with issue metadata and a highlighted word inside the line \u2014 author and role at the bottom. Built for case studies and long reads.",
    "tags": [
      "editorial",
      "quote",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/editorial-quote.tsx",
    "exportName": "EditorialQuote",
    "usageSnippet": "import { EditorialQuote } from \"@/registry/text/editorial-quote\";\n\nexport function Example() {\n  return <EditorialQuote />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "journal-writing",
    "slug": "journal-writing",
    "name": "Journal Writing",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Journal card with title, date header, editable textarea, live word count, and saving status. The writing flow, not just a static textarea mockup.",
    "tags": [
      "journal",
      "text",
      "writing"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/text/journal-writing.tsx",
    "exportName": "JournalWritingCard",
    "usageSnippet": "import { JournalWritingCard } from \"@/registry/text/journal-writing\";\n\nexport function Example() {\n  return <JournalWritingCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "keyboard-shortcuts",
    "slug": "keyboard-shortcuts",
    "name": "Keyboard Shortcuts",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Shortcut reference card with rendered key caps and a \u2318K header hint. Docs pages and onboarding modals use this constantly.",
    "tags": [
      "keyboard",
      "shortcuts",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/keyboard-shortcuts.tsx",
    "exportName": "KeyboardShortcutsCard",
    "usageSnippet": "import { KeyboardShortcutsCard } from \"@/registry/text/keyboard-shortcuts\";\n\nexport function Example() {\n  return <KeyboardShortcutsCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "magazine-cover",
    "slug": "magazine-cover",
    "name": "Magazine Cover",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Tall magazine cover with issue badge, category, title, author, and read time. Hover zoom on the cover image \u2014 editorial hero material.",
    "tags": [
      "cover",
      "magazine",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/magazine-cover.tsx",
    "exportName": "MagazineCoverCard",
    "usageSnippet": "import { MagazineCoverCard } from \"@/registry/text/magazine-cover\";\n\nexport function Example() {\n  return <MagazineCoverCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "notepad",
    "slug": "notepad",
    "name": "Notepad",
    "category": "text",
    "referenceCategory": "text",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Sticky notepad with an italic quote, author line, and checkbox task list. Bookmark ribbon on top \u2014 good for editorial or productivity layouts.",
    "tags": [
      "notepad",
      "text"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/text/notepad.tsx",
    "exportName": "NotepadCard",
    "usageSnippet": "import { NotepadCard } from \"@/registry/text/notepad\";\n\nexport function Example() {\n  return <NotepadCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "flight-boarding",
    "slug": "flight-boarding",
    "name": "Flight Boarding",
    "category": "travel",
    "referenceCategory": "travel",
    "taxonomyGroup": "U. Other Components",
    "description": "Airline boarding pass with tear line, route codes, seat, gate, boarding time, and passenger name. Travel mockups that feel airport-real.",
    "tags": [
      "boarding",
      "flight",
      "travel"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/travel/flight-boarding.tsx",
    "exportName": "FlightBoardingPass",
    "usageSnippet": "import { FlightBoardingPass } from \"@/registry/travel/flight-boarding\";\n\nexport function Example() {\n  return <FlightBoardingPass />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "travel-postcard",
    "slug": "travel-postcard",
    "name": "Travel Postcard",
    "category": "travel",
    "referenceCategory": "travel",
    "taxonomyGroup": "U. Other Components",
    "description": "Vintage sepia postcard with map badge, greeting title, location, and author signature. Wanderlust landing pages and newsletter headers.",
    "tags": [
      "postcard",
      "travel"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/travel/travel-postcard.tsx",
    "exportName": "TravelPostcard",
    "usageSnippet": "import { TravelPostcard } from \"@/registry/travel/travel-postcard\";\n\nexport function Example() {\n  return <TravelPostcard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "annotated-text",
    "slug": "annotated-text",
    "name": "Annotated Text",
    "category": "underlines",
    "referenceCategory": "underlines",
    "taxonomyGroup": "R. Text and Editorial",
    "description": "Hand-drawn text annotations \u2014 wavy underlines, highlights, arrows, brackets, and more. Pass variant and optional color to style any inline label or callout.",
    "tags": [
      "annotated",
      "text",
      "underlines"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/underlines/annotated-text.tsx",
    "exportName": "AnnotatedText",
    "usageSnippet": "import { AnnotatedText } from \"@/registry/underlines/annotated-text\";\n\nexport function Example() {\n  return <AnnotatedText />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "credit-card-glass",
    "slug": "credit-card-glass",
    "name": "Credit Card Glass",
    "category": "users",
    "referenceCategory": "users",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Glassmorphism payment card with chip, masked number, holder name, and expiry. Glow on hover \u2014 fintech landing pages eat this up.",
    "tags": [
      "card",
      "credit",
      "glass",
      "users"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/users/credit-card-glass.tsx",
    "exportName": "CreditCardGlass",
    "usageSnippet": "import { CreditCardGlass } from \"@/registry/users/credit-card-glass\";\n\nexport function Example() {\n  return <CreditCardGlass />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "team-member",
    "slug": "team-member",
    "name": "Team Member",
    "category": "users",
    "referenceCategory": "users",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Full-bleed portrait card \u2014 hover reveals GitHub and mail buttons, role, name, and bio. About pages without the generic card grid.",
    "tags": [
      "member",
      "team",
      "users"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/users/team-member.tsx",
    "exportName": "TeamMemberCard",
    "usageSnippet": "import { TeamMemberCard } from \"@/registry/users/team-member\";\n\nexport function Example() {\n  return <TeamMemberCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "testimonial",
    "slug": "testimonial",
    "name": "Testimonial",
    "category": "users",
    "referenceCategory": "users",
    "taxonomyGroup": "T. Users and Profiles",
    "description": "Auto-advancing testimonial carousel with stars, quote, avatar, and dot navigation. Social proof that moves on its own.",
    "tags": [
      "testimonial",
      "users"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/users/testimonial.tsx",
    "exportName": "TestimonialCarousel",
    "usageSnippet": "import { TestimonialCarousel } from \"@/registry/users/testimonial\";\n\nexport function Example() {\n  return <TestimonialCarousel />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "wallet-pass",
    "slug": "wallet-pass",
    "name": "Wallet Pass",
    "category": "wallet",
    "referenceCategory": "wallet",
    "taxonomyGroup": "U. Other Components",
    "description": "Flippable membership pass \u2014 gradient front with tier and expiry, QR grid on the back. Tap or hover to flip between sides.",
    "tags": [
      "pass",
      "wallet"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/wallet/wallet-pass.tsx",
    "exportName": "WalletPassCard",
    "usageSnippet": "import { WalletPassCard } from \"@/registry/wallet/wallet-pass\";\n\nexport function Example() {\n  return <WalletPassCard />;\n}",
    "controls": [
      "accentColor"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "analog-clock-minimal",
    "slug": "analog-clock-minimal",
    "name": "Analog Clock \u2014 Minimal",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Ticks and hands on a quiet face, nothing else. When you want the time to sit in the background without shouting over your UI.",
    "tags": [
      "analog",
      "clock",
      "minimal",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/analog-clock-minimal.tsx",
    "exportName": "AnalogClockMinimal",
    "usageSnippet": "import { AnalogClockMinimal } from \"@/registry/widgets/analog-clock-minimal\";\n\nexport function Example() {\n  return <AnalogClockMinimal />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "analog-clock-numeric",
    "slug": "analog-clock-numeric",
    "name": "Analog Clock \u2014 Numeric",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Arabic numerals and a live second hand on a clean analog dial. Readable from across the room, still far from a default system clock.",
    "tags": [
      "analog",
      "clock",
      "numeric",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/analog-clock-numeric.tsx",
    "exportName": "AnalogClockNumeric",
    "usageSnippet": "import { AnalogClockNumeric } from \"@/registry/widgets/analog-clock-numeric\";\n\nexport function Example() {\n  return <AnalogClockNumeric />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "analog-clock-roman",
    "slug": "analog-clock-roman",
    "name": "Analog Clock \u2014 Roman",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "A live analog clock dressed in roman numerals \u2014 classic dial, real moving hands. Swap the variant prop to match the mood of your layout.",
    "tags": [
      "analog",
      "clock",
      "roman",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/analog-clock-roman.tsx",
    "exportName": "AnalogClockRoman",
    "usageSnippet": "import { AnalogClockRoman } from \"@/registry/widgets/analog-clock-roman\";\n\nexport function Example() {\n  return <AnalogClockRoman />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "audio-recorder",
    "slug": "audio-recorder",
    "name": "Audio Recorder",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Dark recording card with title, date, animated red waveform, and elapsed time. Play and pause feel like a native voice memo app.",
    "tags": [
      "audio",
      "recorder",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/audio-recorder.tsx",
    "exportName": "AudioRecorderWidget",
    "usageSnippet": "import { AudioRecorderWidget } from \"@/registry/widgets/audio-recorder\";\n\nexport function Example() {\n  return <AudioRecorderWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "battery-face",
    "slug": "battery-face",
    "name": "Battery Face",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Battery level as a character \u2014 arc ring, percentage, hours left, and a face that actually looks sad when you're running low.",
    "tags": [
      "battery",
      "face",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/battery-face.tsx",
    "exportName": "BatteryFaceWidget",
    "usageSnippet": "import { BatteryFaceWidget } from \"@/registry/widgets/battery-face\";\n\nexport function Example() {\n  return <BatteryFaceWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "blob-profile",
    "slug": "blob-profile",
    "name": "Blob Profile",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Profile card with an organic blob-shaped photo frame, name, verified check, and handle. Stands out from every circular-avatar layout on the web.",
    "tags": [
      "blob",
      "profile",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/blob-profile.tsx",
    "exportName": "BlobProfileCard",
    "usageSnippet": "import { BlobProfileCard } from \"@/registry/widgets/blob-profile\";\n\nexport function Example() {\n  return <BlobProfileCard />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "bluetooth-face",
    "slug": "bluetooth-face",
    "name": "Bluetooth Face",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "A teal mascot face that reacts when Bluetooth connects or drops. Toggle on/off with an expression change \u2014 playful, but still reads as a real status widget.",
    "tags": [
      "bluetooth",
      "face",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/widgets/bluetooth-face.tsx",
    "exportName": "BluetoothFaceWidget",
    "usageSnippet": "import { BluetoothFaceWidget } from \"@/registry/widgets/bluetooth-face\";\n\nexport function Example() {\n  return <BluetoothFaceWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "compass",
    "slug": "compass",
    "name": "Compass",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "A compass dial with labeled directions and a needle that follows device tilt. Pass a heading prop or let the browser handle orientation.",
    "tags": [
      "compass",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/compass.tsx",
    "exportName": "CompassWidget",
    "usageSnippet": "import { CompassWidget } from \"@/registry/widgets/compass\";\n\nexport function Example() {\n  return <CompassWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "daily-activity-calendar",
    "slug": "daily-activity-calendar",
    "name": "Daily Activity Calendar",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Month grid for the current month \u2014 today is highlighted in orange, with a short emerald streak on prior days. Pass activeDays or highlightDay to override.",
    "tags": [
      "activity",
      "calendar",
      "daily",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/daily-activity-calendar.tsx",
    "exportName": "DailyActivityCalendarWidget",
    "usageSnippet": "import { DailyActivityCalendarWidget } from \"@/registry/widgets/daily-activity-calendar\";\n\nexport function Example() {\n  return <DailyActivityCalendarWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "dnd-face",
    "slug": "dnd-face",
    "name": "Dnd Face",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Focus mode as a purple moon mascot \u2014 tap to toggle DND and watch the expression shift. Makes a utilitarian setting feel a little human.",
    "tags": [
      "dnd",
      "face",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/dnd-face.tsx",
    "exportName": "DndFaceWidget",
    "usageSnippet": "import { DndFaceWidget } from \"@/registry/widgets/dnd-face\";\n\nexport function Example() {\n  return <DndFaceWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "electric-scooter",
    "slug": "electric-scooter",
    "name": "Electric Scooter",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Ride summary with scooter photo, distance, average speed, and duration. Leaf icon included \u2014 built for micro-mobility or fitness stats.",
    "tags": [
      "electric",
      "scooter",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/electric-scooter.tsx",
    "exportName": "ElectricScooterWidget",
    "usageSnippet": "import { ElectricScooterWidget } from \"@/registry/widgets/electric-scooter\";\n\nexport function Example() {\n  return <ElectricScooterWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "flight-arrival",
    "slug": "flight-arrival",
    "name": "Flight Arrival",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Countdown to landing with departure and arrival airports and a plane moving along a progress bar. Built for travel dashboards and trip widgets.",
    "tags": [
      "arrival",
      "flight",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/flight-arrival.tsx",
    "exportName": "FlightArrivalWidget",
    "usageSnippet": "import { FlightArrivalWidget } from \"@/registry/widgets/flight-arrival\";\n\nexport function Example() {\n  return <FlightArrivalWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "focus-breath",
    "slug": "focus-breath",
    "name": "Focus Breath",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "A breathing guide that pulses between inhale and exhale every four seconds. One tap to start \u2014 useful in wellness or focus flows.",
    "tags": [
      "breath",
      "focus",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/focus-breath.tsx",
    "exportName": "FocusBreathWidget",
    "usageSnippet": "import { FocusBreathWidget } from \"@/registry/widgets/focus-breath\";\n\nexport function Example() {\n  return <FocusBreathWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "heart-rate",
    "slug": "heart-rate",
    "name": "Heart Rate",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Heart rate in the DND face layout \u2014 mascot at the bottom, BPM above the dial, soft pulse on the ring.",
    "tags": [
      "heart",
      "rate",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/heart-rate.tsx",
    "exportName": "HeartRateWidget",
    "usageSnippet": "import { HeartRateWidget } from \"@/registry/widgets/heart-rate\";\n\nexport function Example() {\n  return <HeartRateWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "hydration",
    "slug": "hydration",
    "name": "Hydration",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Tall bottle card \u2014 count at the top, water level rises inside a simple bottle outline. Tap to log a glass.",
    "tags": [
      "hydration",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/hydration.tsx",
    "exportName": "HydrationWidget",
    "usageSnippet": "import { HydrationWidget } from \"@/registry/widgets/hydration\";\n\nexport function Example() {\n  return <HydrationWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ios-calender",
    "slug": "ios-calender",
    "name": "Ios Calender",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Today's date in the classic iOS calendar tile \u2014 red weekday, big day number, month underneath. Updates live, no refresh needed.",
    "tags": [
      "calender",
      "ios",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/ios-calender.tsx",
    "exportName": "IosCalenderWidget",
    "usageSnippet": "import { IosCalenderWidget } from \"@/registry/widgets/ios-calender\";\n\nexport function Example() {\n  return <IosCalenderWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ios-digital-clock",
    "slug": "ios-digital-clock",
    "name": "Ios Digital Clock",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Live HH:MM in an iOS squircle with subtle tick marks around the edge. The kind of clock tile you'd find on a lock screen.",
    "tags": [
      "clock",
      "digital",
      "ios",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/ios-digital-clock.tsx",
    "exportName": "IosDigitalClockWidget",
    "usageSnippet": "import { IosDigitalClockWidget } from \"@/registry/widgets/ios-digital-clock\";\n\nexport function Example() {\n  return <IosDigitalClockWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ios-earbuds",
    "slug": "ios-earbuds",
    "name": "Ios Earbuds",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "AirPods-style widget showing device name and connection status. Small, familiar, and perfect beside other iOS-style controls.",
    "tags": [
      "earbuds",
      "ios",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/ios-earbuds.tsx",
    "exportName": "IosEarbudsWidget",
    "usageSnippet": "import { IosEarbudsWidget } from \"@/registry/widgets/ios-earbuds\";\n\nexport function Example() {\n  return <IosEarbudsWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ios-map-location",
    "slug": "ios-map-location",
    "name": "Ios Map Location",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Map pin widget with your city name \u2014 simple location card in the iOS family. Good for travel apps, weather screens, or profile headers.",
    "tags": [
      "ios",
      "location",
      "map",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/ios-map-location.tsx",
    "exportName": "IosMapLocationWidget",
    "usageSnippet": "import { IosMapLocationWidget } from \"@/registry/widgets/ios-map-location\";\n\nexport function Example() {\n  return <IosMapLocationWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "minimal-agenda",
    "slug": "minimal-agenda",
    "name": "Minimal Agenda",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Today's tasks with times \u2014 tap a row to mark it done with a strikethrough and checkmark. Clean enough for a daily planner sidebar.",
    "tags": [
      "agenda",
      "minimal",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/minimal-agenda.tsx",
    "exportName": "MinimalAgendaWidget",
    "usageSnippet": "import { MinimalAgendaWidget } from \"@/registry/widgets/minimal-agenda\";\n\nexport function Example() {\n  return <MinimalAgendaWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "pomodoro",
    "slug": "pomodoro",
    "name": "Pomodoro",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Dark pomodoro timer \u2014 thin ring, split monospace time, tap to start or pause. Polished to match the DND card size and proportions.",
    "tags": [
      "pomodoro",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/widgets/pomodoro.tsx",
    "exportName": "PomodoroWidget",
    "usageSnippet": "import { PomodoroWidget } from \"@/registry/widgets/pomodoro\";\n\nexport function Example() {\n  return <PomodoroWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "recorder-face",
    "slug": "recorder-face",
    "name": "Recorder Face",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "A quirky record button with a mascot face, circular dial, and live timer. Tap to start and pause \u2014 feels like a tiny dedicated recorder app.",
    "tags": [
      "face",
      "recorder",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/recorder-face.tsx",
    "exportName": "RecorderFaceWidget",
    "usageSnippet": "import { RecorderFaceWidget } from \"@/registry/widgets/recorder-face\";\n\nexport function Example() {\n  return <RecorderFaceWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "ride-pickup",
    "slug": "ride-pickup",
    "name": "Ride Pickup",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Uber-style pickup card with brand, ETA, car illustration, and vehicle ID. The waiting-screen moment, ready to paste into a mobility app.",
    "tags": [
      "pickup",
      "ride",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/ride-pickup.tsx",
    "exportName": "RidePickupWidget",
    "usageSnippet": "import { RidePickupWidget } from \"@/registry/widgets/ride-pickup\";\n\nexport function Example() {\n  return <RidePickupWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "sleep-score",
    "slug": "sleep-score",
    "name": "Sleep Score",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Sleep score in the DND face layout \u2014 sleeping mascot at the bottom, score and quality above, duration tucked below.",
    "tags": [
      "score",
      "sleep",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/sleep-score.tsx",
    "exportName": "SleepScoreWidget",
    "usageSnippet": "import { SleepScoreWidget } from \"@/registry/widgets/sleep-score\";\n\nexport function Example() {\n  return <SleepScoreWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "step-count",
    "slug": "step-count",
    "name": "Step Count",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Editorial step stat \u2014 light wide card, large number, goal in a quiet footer row. No progress bars or icons.",
    "tags": [
      "count",
      "step",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/step-count.tsx",
    "exportName": "StepCountWidget",
    "usageSnippet": "import { StepCountWidget } from \"@/registry/widgets/step-count\";\n\nexport function Example() {\n  return <StepCountWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "stopwatch",
    "slug": "stopwatch",
    "name": "Stopwatch",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Millisecond-precision stopwatch with reset, play-pause, and stop in a compact white widget. Running state shown with a small indicator dot.",
    "tags": [
      "stopwatch",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": true,
    "isNew": false,
    "filePath": "registry/widgets/stopwatch.tsx",
    "exportName": "StopwatchWidget",
    "usageSnippet": "import { StopwatchWidget } from \"@/registry/widgets/stopwatch\";\n\nexport function Example() {\n  return <StopwatchWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "torch-face",
    "slug": "torch-face",
    "name": "Torch Face",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Yellow flashlight toggle with a face that lights up when the torch is on. Small detail, but the kind people notice on a control sheet.",
    "tags": [
      "face",
      "torch",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/torch-face.tsx",
    "exportName": "TorchFaceWidget",
    "usageSnippet": "import { TorchFaceWidget } from \"@/registry/widgets/torch-face\";\n\nexport function Example() {\n  return <TorchFaceWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "voice-assistant",
    "slug": "voice-assistant",
    "name": "Voice Assistant",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "Animated equalizer bars and a mic button that flip between idle and listening. Builds the voice-AI moment without building the whole assistant.",
    "tags": [
      "assistant",
      "voice",
      "widgets"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/voice-assistant.tsx",
    "exportName": "VoiceAssistantWidget",
    "usageSnippet": "import { VoiceAssistantWidget } from \"@/registry/widgets/voice-assistant\";\n\nexport function Example() {\n  return <VoiceAssistantWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  },
  {
    "id": "wifi-toggle",
    "slug": "wifi-toggle",
    "name": "Wifi Toggle",
    "category": "widgets",
    "referenceCategory": "widgets",
    "taxonomyGroup": "E. Widgets",
    "description": "The toggle you'd expect on an iPhone \u2014 network name, on/off switch, that familiar iOS weight. Drop it into any control panel or settings screen.",
    "tags": [
      "toggle",
      "widgets",
      "wifi"
    ],
    "framework": [
      "react",
      "nextjs"
    ],
    "dependencies": [
      "clsx",
      "lucide-react",
      "tailwind-merge"
    ],
    "status": "tested",
    "featured": false,
    "isNew": false,
    "filePath": "registry/widgets/wifi-toggle.tsx",
    "exportName": "WiFiToggleWidget",
    "usageSnippet": "import { WiFiToggleWidget } from \"@/registry/widgets/wifi-toggle\";\n\nexport function Example() {\n  return <WiFiToggleWidget />;\n}",
    "controls": [
      "accentColor",
      "compact"
    ],
    "a11yNotes": "Supports keyboard navigation, focus-visible outlines, semantic ARIA attributes, and prefers-reduced-motion."
  }
];

export const COMPONENTS: ComponentMeta[] = [
  ...CORE_COMPONENTS,
  ...PREBUILT_COMPONENTS,
];

const CATEGORY_ALIASES: Record<string, string> = {
  calender: "calendar",
  "pricing-card": "pricing",
  "dropdown-menu": "dropdowns",
  "image-gallery": "gallery",
  "social-media": "socials",
  form: "forms",
  input: "inputs",
};

export function getComponentBySlug(slug: string): ComponentMeta | undefined {
  return COMPONENTS.find((c) => c.slug === slug);
}

export function getComponentsByCategory(categorySlug: string): ComponentMeta[] {
  const norm = CATEGORY_ALIASES[categorySlug] ?? categorySlug;
  return COMPONENTS.filter((c) => c.category === norm);
}

export function getAdjacentComponents(slug: string): {
  prev: ComponentMeta | null;
  next: ComponentMeta | null;
} {
  const idx = COMPONENTS.findIndex((c) => c.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? COMPONENTS[idx - 1] : null,
    next: idx < COMPONENTS.length - 1 ? COMPONENTS[idx + 1] : null,
  };
}

export function getRelatedComponents(meta: ComponentMeta, limit = 4): ComponentMeta[] {
  return COMPONENTS.filter((c) => c.category === meta.category && c.slug !== meta.slug).slice(0, limit);
}

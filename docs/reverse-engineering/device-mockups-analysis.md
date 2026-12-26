# Device Mockups Analysis

## 1. Inspected Mockup Components (6 / 6 Accessible)

| Slug | Title | Finishes / Themes | Key Props & Features |
|---|---|---|---|
| `phone` | Apple iPhone | `purple`, `orange`, `white`, `titanium`, `cherry` | Dynamic Island toggle (`showDynamicIsland`), top-crop `visibleRatio`, full-screen `children` slot |
| `ipad` | Apple iPad | `space-gray`, `space-black`, `silver`, `starlight`, `blue`, `purple`, `pink`, `yellow` | Metallic bezel, top-edge buttons, `showCamera` toggle, `visibleRatio` crop |
| `laptop` | Apple MacBook | `gray` (default), `titanium` | Lid + webcam bezel + metallic keyboard/trackpad base + hinge notch |
| `apple-watch` | Apple Watch | `black`, `silver`, `titanium`, `starlight`, `blue`, `gold`, `rose` | Sport band top/bottom straps, digital crown + side button, rounded display slot |
| `ipod` | Apple iPod | `silver`, `black`, `white`, `pink`, `blue`, `green`, `red` | Screen slot + interactive click wheel (`Menu`, Play/Pause, Next, Prev, center select) |
| `browser` | Apple Browser | `light`, `dark`, `transparent` | Window chrome with traffic lights, editable URL bar, navigation arrows, viewport slot |

## 2. Independent CSS/SVG Construction Plan

All 6 device mockups (plus dedicated mobile/tablet browser frame presets in `/devices`) will be constructed purely with original Tailwind CSS gradients, layered inset shadows, and clean geometric SVG/HTML details—zero proprietary Apple or third-party raster frame assets. In `/devices`, users can interactively switch device type, finish colorway, orientation/scale, URL/notch toggles, and inject live library components or custom image URLs into the screen slot.

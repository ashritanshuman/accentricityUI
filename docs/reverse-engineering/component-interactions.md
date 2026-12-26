# Component Interactions Analysis

## 1. Runtime Interaction Patterns Observed via REA

### Add-to-Cart Button (`/components/add-to-cart-button`)
Verified via `capture_browser_scenario` (`steps/56`):
- **Idle**: `button "Add to cart"`, `data-phase="idle"`, raised dark 3D key shadow.
- **Click → Loading** (0–1200 ms): `button "Adding..." [disabled]`, `aria-busy="true"`, sunken key shadow, spinning `Loader2` icon crossfading with bag icon.
- **Added** (1200–2800 ms): `button "Added to cart" [disabled]`, emerald-600 key with `Check` icon.
- **Reset** (>2800 ms): Automatically clears timers and returns to `idle`. Cleanup clears `setTimeout` refs on unmount.

### Toggle & Mascot Widgets (`/`, `/components/bluetooth-face`, `/components/torch-face`, `/components/dnd-face`)
- Stateful buttons expose `aria-pressed="true" | "false"` and descriptive labels (`Turn Bluetooth off`, `Turn torch on`).
- Face expressions (eyes/mouth/accent glow) transition smoothly on toggle while respecting `motion-reduce:transition-none`.

### Journal Writing (`/`, `/components/journal-writing`)
- Controlled `<textarea>` updates a live word counter (`0 words` → `N words`) and displays a `role="status"` save indicator (`Saved` / `Saving...`).

## 2. Complex Interaction Specifications Across the 207 Catalog

For Open UI Library, every interactive category implements genuine client-side state machines:
- **Buttons**: `slide-to-confirm-button` (pointer capture drag threshold + snap-back + confirmed reset), `hold-to-delete-button` (pointer/keyboard hold interval progress ring + release cancel + complete), `quantity-stepper-button` (min/max bounds + repeat/click), `copy-button` (real `navigator.clipboard.writeText` + 2s copied state), `segmented-toggle-button` (keyboard arrow switching + active pill), `dimple-switch` / `slate-chip-switch` / `cinder-latch-button` (`role="switch"` + `aria-checked`).
- **Inputs & OTP**: `otp-boxed-input` / `otp-underline-input` (single-char numeric focus advance, Backspace backward focus, ArrowLeft/Right, multi-digit clipboard paste across all boxes), `combobox-field-input` (filterable dropdown + keyboard ArrowUp/Down/Enter/Escape), `date-field-input` & `date-range-picker` (interactive month grid + range highlight), `file-upload-field-input` (drag-and-drop + file list + size formatting + remove), `password-field-input` (visibility toggle + strength meter).
- **Forms**: `login-form`, `signup-form`, `forgot-password-form`, `contact-form`, `newsletter-form` with client-side Zod validation, inline error states, submitting spinner, and resettable success confirmation.
- **Docks**: `mac-dock`, `app-dock`, `editor-tool-dock` (pointer proximity magnification + tooltip labels + active dot indicators), `spotlight-bar` (live filterable command list + Enter execution).
- **Audio & Widgets**: `music-player`, `music-playlist`, `now-playing-bar`, `audio-recorder` (real timer/scrubber/Web Audio API or graceful simulated waveform when mic permission is absent), `pomodoro`, `stopwatch`, `hydration`, `compass`, `focus-breath`, `minimal-agenda`.
- **Tables**: `customers-table`, `orders-table`, `tasks-table`, `team-members-table`, `recent-transactions-table`, `users-select-table` (column sorting, search/status filtering, row selection checkboxes, pagination).

## 3. Inspection Limitation Note

All 207 component pages were verified accessible (HTTP 200) and their public descriptions, exported symbols, dependencies, and setup metadata were extracted. Deep live browser click-through captures were executed on representative complex components (`add-to-cart-button`, `phone`, `otp-boxed-input`, `/components`, `/`); remaining component behaviors were documented from each component's published specification and source interface on `opensourceui.in`.

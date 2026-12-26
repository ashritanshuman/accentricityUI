# Contributing to Open UI Library

Thank you for contributing! Open UI Library is a community-driven, MIT-licensed UI component ecosystem.

## Adding or Updating a Component

1. Create a self-contained `"use client"` (when interactive) TSX component under `registry/<category>/<slug>.tsx` with an exported typed Props interface.
2. Ensure keyboard accessibility, visible `focus-visible` outlines, semantic ARIA attributes, and `motion-reduce:transition-none` support.
3. Add or update the component metadata in `data/components.ts` and register its lazy loader in `lib/registry.ts`.
4. Add unit/interaction tests under `tests/unit/` and verify:
   ```bash
   npm run typecheck
   npm run lint
   npm test
   npm run build
   ```
5. Do not include proprietary source code, trademarked logos, or restricted assets.

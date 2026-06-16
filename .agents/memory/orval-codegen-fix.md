---
name: Orval codegen conflict fix
description: How to resolve duplicate export name collision when Orval generates both Zod schemas and TypeScript types
---

## Problem
When `orval.config.ts` uses `mode: "split"` AND `schemas: { path: "generated/types", type: "typescript" }` for the Zod output, it generates TypeScript types in `generated/types/` AND Zod schemas in `generated/api.ts`. The auto-generated `src/index.ts` re-exports both, causing "already exported" TS2308 errors because body type names (RegisterBody, LoginBody, etc.) collide.

## Fix
In `orval.config.ts` for the `zod` output block:
1. Remove the `schemas` option entirely
2. Change `mode: "split"` to `mode: "single"` and set `target: "generated/api.ts"`
3. Manually update `lib/api-zod/src/index.ts` to only `export * from "./generated/api"` (no types re-export)

**Why:** Orval regenerates `src/index.ts` on each codegen run with `clean: true`, so manual edits to that file don't survive unless the config no longer generates the types barrel.

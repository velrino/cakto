---
name: frontend-architecture
description: Plan, implement or review modular React and Next.js frontends. Use when adding routes, moving frontend logic, deciding where shared code belongs, or reviewing a frontend diff before commit.
---

# Frontend architecture

Inspect the nearest route, a sibling module, its public exports, path aliases and the project's build scripts. Use the repository's existing structure where it differs. For new code, use English identifiers, paths and route slugs. Preserve translations and compatibility for published URLs.

## Choose an owner

Start with the smallest scope that covers the actual consumers. Search for existing implementations before adding files. Create directories only for code the change needs.

| Scope | Responsibility |
| --- | --- |
| `app/` | Route parameters, metadata, layouts and choosing a module entry point |
| `modules/<domain>/` | One product capability with a root component and a narrow public API |
| `modules/<domain>/<variant>/` | A distinct presentation or flow within that capability |
| `modules/<domain>/shared/` | Behavior and UI used by multiple variants of one domain |
| `shared/` | Application concerns used across domains, such as locale and theme |
| `components/ui/` | Reusable design primitives with no domain dependencies |
| `lib/` | Infrastructure and low-level utilities |

For example, a tooltip showing sales on two home scenes belongs in `modules/home/shared/ui/`. Keep the 3D hit testing inside each scene. A connection dialog owned by MCP stays in `modules/mcp/` even when both scenes use it.

## Compose a module

- Use a root such as `CheckoutRoot.tsx` to assemble page sections and coordinate shared state. Keep route files thin.
- Put page regions in `sections/`, display components in `ui/` and user workflows in `features/`. Keep a hook beside its single consumer. Use `hooks/` for hooks with multiple consumers.
- Put transport in `services/`, boundary conversions in `adapters/`, stable settings in `configs/` and copy or illustrative records in `data/`. Keep types close to their owner and use `types/` for shared contracts.
- Import across domains through `index.ts` or a named public entry point. Keep server-safe exports separate when importing a client dependency would cross a rendering boundary. Avoid importing a module's own barrel from its internals.
- Keep shared dependencies flowing toward smaller primitives. Pass variant-specific content as props or slots. Extract shared logic when consumers share behavior and a reason to change.

## Review before commit

Trace changed imports from the route through the module. Check for cycles, sibling variants reaching into each other, leaked private paths, duplicate state and unnecessary client bundles. Verify moved files have no stale importers, broken aliases or missing assets. Check cleanup of subscriptions, observers, timers and rendering resources.

Review the staged diff for dead code, debug output and unrelated edits. Run the project's relevant lint, type, test and build checks. For review-only requests, report concrete findings with file locations, impact and a focused correction. Keep the working tree unchanged. State which checks were run and which remain unverified.

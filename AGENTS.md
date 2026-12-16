# Cakto MCP contributor instructions

## Engineering review

Use [review](.agents/skills/review/SKILL.md) for code reviews and for the staged diff before committing code. Start with the intended behavior and verify each finding against callers and existing safeguards. For review-only requests, report findings without editing files. When fixes are explicitly requested, verify them and report any remaining risks.

## Frontend work

Use the repository copies of the skills below. Read each applicable skill before implementation or review and apply its checks to the proposed diff before each authorized commit.

- Use [frontend-architecture](.agents/skills/frontend-architecture/SKILL.md) for frontend implementation, refactoring and review. Follow the nested Next.js instructions in [frontend/mcp/AGENTS.md](frontend/mcp/AGENTS.md).
- Also use [design-system](.agents/skills/design-system/SKILL.md) for changes affecting UI, accessibility, themes, translations, layout or motion. Check both home variants when changing shared UI.

Keep implementation names and route paths in English. Retain Portuguese and English copy and query-based locale selection. Keep the public routes `/`, `/globe` and `/cube` usable under the GitHub Pages base path.

The two variants live under `frontend/mcp/modules/home`. Use `home/shared` for home-specific reuse and the application-level `shared` directory for locale and theme. Routes consume the public variant and shared entry points. Import server-safe copy through `@/modules/mcp/content` and MCP interaction APIs through `@/modules/mcp`.

## Before committing

1. Review the exact files for this stage. Check the staged diff and run `git diff --cached --check`. Preserve unrelated local work.
2. For frontend code, run `npm run lint` and `npm run typecheck` from `frontend/mcp`. Verify the production export with `NEXT_PUBLIC_BASE_PATH=/cakto npm run build` for changes affecting the build, routes, imports or rendered site. Reuse results for an unchanged tree. For skill-only changes, validate the changed skills with the skill creator's validator.
3. Report failures and any verification gaps. Keep review-only requests read-only.
4. Use [commit-message](.agents/skills/commit-message/SKILL.md) for every commit or amend. Use English subjects and bodies. Include exactly one Codex coauthor trailer per Codex commit.

A request to implement or review changes does not grant permission to commit, push or deploy. A push to `master` triggers the Pages workflow.

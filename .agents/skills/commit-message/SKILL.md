---
name: commit-message
description: Write, check, or amend Git commit messages for Cakto MCP using a contextual emoji, an uppercase scope in brackets, and a short English description.
---

# Cakto MCP commit messages

Use `EMOJI [CONTEXT] DESC` as the subject. Choose the emoji for the change and use the actual area in brackets, such as `[PROJECT]`, `[FRONTEND]`, or `[SQUARE]`. Start the description with an English verb. If the user supplies an exact subject, use it as written.

Use `[BACKEND]` for general server changes and a more specific scope such as `[API]`, `[DB]`, or `[SQUARE]` when it identifies the affected area. If a commit spans the frontend and backend to deliver one feature, use the feature as the scope, such as `[MENU]`.

The following examples are a starting point for choosing an emoji.

| Change | Example |
| --- | --- |
| Project start | `🚀 [PROJECT] Start project` |
| Server setup | `🏗️ [BACKEND] Set up the server` |
| Feature | `✨ [API] Add menu endpoint` |
| Feature across layers | `✨ [MENU] Show live menu prices` |
| Design | `🎨 [FRONTEND] Refine mobile menu layout` |
| Accessibility | `♿ [FRONTEND] Add keyboard navigation` |
| Database | `🗃️ [DB] Add menu items table` |
| Integration | `🔌 [SQUARE] Sync menu items from Square` |
| Analytics | `📊 [POSTHOG] Track order button clicks` |
| Bug fix | `🐛 [BACKEND] Fix duplicate order creation` |
| Refactor | `♻️ [FRONTEND] Simplify menu rendering` |
| Performance | `⚡ [FRONTEND] Reduce image loading time` |
| Documentation | `📝 [DOCS] Document commit conventions` |
| Menu content | `🍔 [MENU] Add combo meals` |

For new commits, add a brief English body explaining what changed and why. Include exactly one `Co-authored-by: Codex <codex@openai.com>` trailer in every commit created or amended by Codex. When amending, preserve the human author, other co-authors, and any message content outside the requested edit.

Use this convention for authorized Git actions. A request to draft or check a message does not authorize a commit, amend, or push.

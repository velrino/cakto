---
name: commit-message
description: Draft or review English commit messages with an emoji and uppercase scope for repositories using this convention. Use before an authorized commit or amend. Follow any more specific repository instructions.
---

# Commit messages

Check the applicable repository instructions and recent subjects first. Respect a user-supplied subject verbatim. When a repository has its own commit skill, use that version.

## Prepare one coherent change

- Inspect the working tree and staged diff. Separate independent changes into meaningful stages when requested. Keep a move with its import updates so the commit remains usable.
- Review the proposed files for unrelated changes and sensitive values. Preserve unrelated staged and unstaged work. Check the staged diff for whitespace errors.
- For a review or a draft, leave the index and history untouched. Commit, amend, push and deploy only within the user's authorization.

## Write the message

Use `EMOJI [SCOPE] Verb and concise description`. Choose the narrowest meaningful scope from the changed behavior. Use an imperative English verb and omit the final period in the subject.

| Change | Example subject |
| --- | --- |
| Feature | ✨ [HOME] Let visitors switch experiences |
| Fix | 🐛 [GLOBE] Clear the tooltip after scrolling |
| Visual change | 🎨 [UI] Align client buttons on small screens |
| Accessibility | ♿ [HOME] Support keyboard navigation in both scenes |
| Refactor | ♻️ [MCP] Share connection instructions across clients |
| Performance | ⚡ [CUBE] Pause rendering outside the viewport |
| Tooling | 🔧 [CI] Check module boundaries before deployment |
| Documentation | 📝 [DOCS] Explain the home module structure |

Add a short English body explaining what changed and why. Mention a tradeoff or migration only when it affects the reader.

Include exactly one `Co-authored-by: Codex <codex@openai.com>` trailer in each commit created or amended by Codex. Keep the human author, other coauthors and unrelated message content intact on amend. Verify the resulting subject, trailers and changed files.

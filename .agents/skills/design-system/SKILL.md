---
name: design-system
description: Implement or review user-facing frontend changes against an existing design system. Use for components, page layouts, themes, responsive behavior, interaction states, motion and visual checks before commit.
---

# Design system

Read the project's theme definitions, shared UI primitives and one comparable screen. Identify the actual typography, spacing, color roles, radii, breakpoints and interaction patterns. Preserve the project's visual identity across screens.

## Implement

- Reuse existing primitives and variants. In a shadcn/ui project, inspect the local implementation and its underlying library before choosing props or composition APIs.
- Prefer semantic tokens for surfaces, text, borders, accents and focus. Scope art direction such as a scene palette to its owner. Promote a value to a shared token when it has a reusable semantic role.
- Keep shared controls consistent in size, alignment and behavior. Use equal widths for equivalent actions in a vertical list. Preserve readable labels and touch targets when space is tight.
- Give repeated interactions one implementation. A mobile menu may present desktop actions differently while sharing their state and handlers.
- Preserve visible focus, accessible names, keyboard operation and focus return. Offer touch and keyboard alternatives for hover content. Avoid conveying state through color alone.
- Keep strings in the existing localization flow. Format amounts and dates for the active locale. Check long translations and preserve route state during language changes.
- Respect reduced motion. Stop expensive animation when hidden, release resources on unmount and keep essential content usable if rendering fails.

## Review the changed experience

Choose checks based on the diff. Use available visual evidence and authorized tooling. Record the surface, viewport and result for checks performed.

| Area | What to exercise |
| --- | --- |
| Layout | Narrow phone, desktop and widths around changed breakpoints. Look for overflow, clipped text, overlapping sticky headers and obscured anchors. |
| Appearance | Supported themes, contrast and relevant hover, focus, active, disabled and selected states. |
| Navigation | Tab order, Enter or Space, Escape, focus return, touch dismissal and scroll position after switching views. |
| Content | Supported locales, long labels and applicable loading, empty, error and success states. |
| Motion | Reduced motion, scrolling, repeated entry and exit, interaction while animating and fallback behavior. |

Check changes to shared primitives in representative consumers. Distinguish simulated devices from physical devices. Report any untested behavior explicitly. For a review-only task, describe reproducible problems and their impact without editing files.

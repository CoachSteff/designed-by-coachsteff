---
title: Backlog — designed-by-coachsteff
project: designed-by-coachsteff
next_id: 3
last_groomed: 2026-12-12
---

## Doing

## Ready

## Open

## Blocked

## Done
## Dropped
### B-001 Add a canvas placement for the "Designed by CoachSteff" signature  `P2`
- Added: 2026-12-12 · source: Steff (session 261212-tall-cloud), pattern from another CoachSteff app
- Done when: `ai-context/DESIGN_RULES.md` section 7 and the README offer two placements for the `line` signature in an app and leave the choice to the developer: (a) the bottom of the sidebar, as today, or (b) the lower-left corner of a canvas area (3D stage, editor, board, map), inset `--space-4`, above the canvas layer, still visible with side panels collapsed, never covering a control; the Settings > About card stays either way; `components/html/base.css` ships a `.designed-by--canvas` modifier (absolute, `left`/`bottom: var(--space-4)`, `z-index` above the canvas, tokens only, no literal colours) and `DesignedByCoachSteff` accepts `variant="canvas"` producing the same; `docs/index.html` shows it on a demo canvas, confirmed by headless Chrome screenshots in light and dark; `npm run check` passes.
- Decision: 2026-12-12 · Steff: both placements exist, the developer decides which one an app uses.
- Notes: reference implementation is another CoachSteff app's `index.html` (`<a class="designed-by stage__sig">` inside the stage) and `src/style.css` `.stage__sig { position: absolute; left: var(--space-4); bottom: var(--space-4); z-index: 2; }`. Rolling it out to existing apps is per-app work, filed in each app's own backlog.
- Dropped: 2026-12-13 · why: Steff, the signature moves out of the sidebar and off the canvas into the bottom-right corner of the status bar every app now has (APP_FRAMEWORK.md section 3b).
### B-002 Make every text token pass WCAG AA in light and dark  `P2`
- Dropped: 2026-12-13 · why: Steff, the AA colours read worse than her own; reverted to the previous tokens.


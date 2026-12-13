---
title: Backlog — designed-by-coachsteff
project: designed-by-coachsteff
next_id: 13
last_groomed: 2026-12-13
---

## Doing

### B-012 Show how an existing app swaps its copied tokens for a pinned release  `P2`
- Added: 2026-12-13 · source: Steff (first real consumer), session 261213-ivory-flint
- Done when: (1) the README section "Use it in a new project" gains a subsection for an app that already carries a copy of the tokens: install a pinned tag, replace the copy with `@import` from the package, keep the app's own colours (rule 12), repoint tests that read the old file; (2) every step in it was carried out on the first consuming app's branch, which builds and passes its tests; (3) everything that app needed and the system lacks is a new backlog item here; (4) no file names the app (B-006).
- Started: 2026-12-13
- Sprint: 261213-fine-eddy · worker: 261213-silver-pass · attempt: 1

## Ready

## Open

## Blocked

## Done
### B-010 Publish the style guide and the app templates on design.coachsteff.live  `P1`
- Added: 2026-12-13 · source: Steff, session 261213-ivory-flint; domain chosen by Steff 13 Dec (session 261213-fine-eddy)
- Done when: (1) a Pages workflow publishes `docs/`, `templates/`, `tokens/`, `components/` and `assets/` with their relative paths intact, after `npm run check` passes; (2) `design.coachsteff.live` is a CNAME to `coachsteff.github.io` in the Hostinger zone of coachsteff.live (zone snapshot taken first, no other record changed), set as the Pages custom domain with HTTPS enforced; (3) https://design.coachsteff.live/docs/ and /templates/ answer 200 over HTTPS with a valid certificate, and the root URL lands on the style guide; (4) a scripted crawl of every relative `href`/`src` in `docs/index.html` and `templates/*.html` on the live site finds 0 non-200 answers; (5) headless Chrome screenshots of the live style guide and templates index, light and dark, show the tokens applied; (6) the README links the live URL near the top and in "What is in here".
- Notes: outward-facing, put in the sprint by Steff (goal 1, 13 Dec; DNS at Hostinger allowed). Pages source is "GitHub Actions".
- Done: 2026-12-13 · evidence: (1) pages.yml runs check then deploys the five folders, runs 49115306493/49115325697 green; (2) CNAME design -> coachsteff.github.io added (zone 41 -> 42 records, Hostinger snapshot 204420772), Pages cname set, HTTPS enforced, cert approved; (3) /, /docs/, /templates/ 200 with valid TLS, root redirects to docs/; (4) crawl 15 relative URLs over 6 pages, 0 non-200; (5) light/dark screenshots checked by lead; (6) README links at intro and in What is in here · commit a280be4 (PR #5)
### B-011 Run `npm run check` on every pull request and every push to main  `P1`
- Added: 2026-12-13 · source: Steff (asked explicitly), session 261213-ivory-flint
- Done when: (1) `.github/workflows/check.yml` runs `npm run check` on `pull_request` and on `push` to `main`, on a current Node LTS, every action pinned to a version tag; (2) a pull request carrying the workflow shows the check green on GitHub; (3) a scratch pull request that breaks a token (an undefined `var()` or a failing contrast pair) shows it red, and is then closed unmerged with its branch deleted; (4) the README carries a badge for this workflow's status on `main`.
- Notes: a signal, not a gate: no branch protection. check.mjs is pure Node, so no `npm ci` needed. Public repo, so no Actions minutes cost.
- Done: 2026-12-13 · evidence: (1) check.yml on pull_request + push main, Node 26, actions pinned v7.0.1/v7.2.0; (2) PR #3 green, push run on main green (run 49115222636); (3) PR #4 broken token red (run 49115130253), closed unmerged; (4) badge in README · commit 0b1a343
### B-009 State that the repo is an educational example that takes no contributions  `P2`
- Added: 2026-12-13 · source: Steff
- Done when: the README says, at the top and in Licence, that this is an example for educational purposes that others may copy but not contribute to; `CONTRIBUTING.md` says the same and that issues and pull requests are closed unreviewed; GitHub issues are switched off.
- Done: 2026-12-13
- Released: v1.1.1
### B-003 Breakpoint tokens above 1024 px  `P2`
- Added: 2026-12-13 · source: CoachSteff.live Studio
- Done when: `xl` 1280, `wide` 1920 and `ultra` 2400 exist in `tokens/variables.css` and `tokens/theme.css`, documented in DESIGN_RULES and APP_FRAMEWORK; `npm run check` passes.
- Done: 2026-12-13 · bcfaf32 (PR #1)
- Released: v1.1.0
### B-004 Media card, media thumbnail and chart palette  `P2`
- Added: 2026-12-13 · source: CoachSteff.live Studio
- Done when: `.media-card`, `.media-thumb`, `.media-grid` in base.css and `MediaCard`/`MediaThumb` in React; `--chart-*` tokens are aliases of brand tokens, gated by `npm run check`; shown in `docs/index.html` light and dark.
- Done: 2026-12-13 · 47a8ca8 (PR #2)
- Released: v1.1.0
### B-005 Open the design system under MIT, keep the brand  `P1`
- Added: 2026-12-13 · source: Steff (yes to an open licence, 12 Dec; licence holder Steff, signature only on her products, 13 Dec)
- Done when: repo `CoachSteff/designed-by-coachsteff` is public; `LICENSE` is plain MIT and GitHub detects it; `TRADEMARKS.md` reserves name, logos, mark and signature; the signature rule names Steff's products only; a no-login `npm i github:CoachSteff/designed-by-coachsteff` succeeds.
- Done: 2026-12-13 · f9617e4, 55330f3
- Released: v1.1.0
### B-006 Remove the names of Steff's other apps  `P2`
- Added: 2026-12-13 · source: Steff
- Done when: no file in the repo names another of Steff's apps; CoachSteff.live, her website, stays.
- Done: 2026-12-13 · 30d2813 and the follow-up commit
- Released: v1.1.0
### B-007 README logo, website link and badges  `P3`
- Added: 2026-12-13 · source: Steff
- Done when: the README opens with the CoachSteff logo (black in light mode, white in dark), a link to https://coachsteff.live and the customary design-system badges.
- Done: 2026-12-13
- Released: v1.1.0
### B-008 Release documentation, version numbers and tags  `P1`
- Added: 2026-12-13 · source: Steff (from now on, aligned with the backlog)
- Done when: `RELEASING.md` and `CHANGELOG.md` exist; `package.json` carries the version; tags `v1.0.0` and `v1.1.0` exist with GitHub releases; AGENTS.md points to the release process.
- Done: 2026-12-13
- Released: v1.1.0
## Dropped
### B-001 Add a canvas placement for the "Designed by CoachSteff" signature  `P2`
- Added: 2026-12-12 · source: Steff (session 261212-tall-cloud), pattern from another CoachSteff app
- Done when: `ai-context/DESIGN_RULES.md` section 7 and the README offer two placements for the `line` signature in an app and leave the choice to the developer: (a) the bottom of the sidebar, as today, or (b) the lower-left corner of a canvas area (3D stage, editor, board, map), inset `--space-4`, above the canvas layer, still visible with side panels collapsed, never covering a control; the Settings > About card stays either way; `components/html/base.css` ships a `.designed-by--canvas` modifier (absolute, `left`/`bottom: var(--space-4)`, `z-index` above the canvas, tokens only, no literal colours) and `DesignedByCoachSteff` accepts `variant="canvas"` producing the same; `docs/index.html` shows it on a demo canvas, confirmed by headless Chrome screenshots in light and dark; `npm run check` passes.
- Decision: 2026-12-12 · Steff: both placements exist, the developer decides which one an app uses.
- Notes: reference implementation is another CoachSteff app's `index.html` (`<a class="designed-by stage__sig">` inside the stage) and `src/style.css` `.stage__sig { position: absolute; left: var(--space-4); bottom: var(--space-4); z-index: 2; }`. Rolling it out to existing apps is per-app work, filed in each app's own backlog.
- Dropped: 2026-12-13 · why: Steff, the signature moves out of the sidebar and off the canvas into the bottom-right corner of the status bar every app now has (APP_FRAMEWORK.md section 3b).
### B-002 Make every text token pass WCAG AA in light and dark  `P2`
- Dropped: 2026-12-13 · why: Steff, the AA colours read worse than her own; reverted to the previous tokens.


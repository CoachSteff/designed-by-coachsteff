# Changelog

Everything that ships in the design system, newest first. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/); versions follow [Semantic Versioning](https://semver.org).
How a release is made: [RELEASING.md](RELEASING.md). Each line ends with its backlog item.

## [Unreleased]

## [3.0.1] - 2026-12-13

### Fixed

- The live style guide shows the app shell: the template screenshots, the required elements, the Never list and the
  shell audit, in place of a small demo shell that did not follow the templates itself (B-018).

## [3.0.0] - 2026-12-13

### Added

- A shell audit: `components/html/shell-audit.js` checks in a rendered page that an app's shell is the template's
  shell (regions, sidebar order, Projects, Pinned and Recent, top bar, panels with rails, the assistant, the signature,
  one frame per region); `scripts/audit-shell.mjs <url>` runs it in light and dark with screenshots (B-016).
- Reference screenshots of the four templates at 1440 x 900, light and dark, in `docs/reference/` (B-016).
- APP_FRAMEWORK section 0: what "follow it exactly" means, the procedure, a shell map with a worked example, and a
  Never list (B-016).

### Changed

- An app with documents always has the create action, Projects, Pinned and Recent; the sidebar holds nav items only.
  The view has no frame around its content and a tool view no title bar of its own. An app with AI shows the
  Assistant rail from its first version. The signature is the snippet or component, never typed text. A React app
  builds its shell from the `app.css` classes. To follow this release: run `npm run add` again to refresh the copied
  rules, replace the Design section in AGENTS.md with the new `ai-context/AGENTS.snippet.md`, fill in the shell map
  and make `scripts/audit-shell.mjs` pass (B-016).

## [2.0.0] - 2026-12-13

### Changed

- The active nav item is a raised card without the blue bar on its left edge, in plain CSS (`.nav-item`), in React
  (`NavItem`) and in the design rules. A project that wants the old look adds `inset 3px 0 0 var(--color-signature)`
  to its own active item; nothing else changes (B-015).

## [1.1.2] - 2026-12-13

### Added

- The style guide and the app templates are live at https://design.coachsteff.live, published by GitHub Pages on
  every push to `main` after `npm run check` passes (B-010).
- A GitHub Action runs `npm run check` on every pull request and every push to `main`, with a status badge in the
  README (B-011).
- The README shows how an existing app swaps its copy of the tokens for a pinned release, and how to prove nothing
  visible changed: computed tokens and screenshots compared before and after (B-012).

## [1.1.1] - 2026-12-13

### Changed

- The README and a new `CONTRIBUTING.md` state that this is an example for educational purposes: copy it, do not
  contribute to it. GitHub issues are switched off (B-009).

## [1.1.0] - 2026-12-13

### Added

- Breakpoint tokens above 1024 px: `xl` 1280, `wide` 1920, `ultra` 2400. Wide screens gain a column instead of
  stretching one (B-003).
- Media card, media thumbnail (square and row) and media grid, in plain CSS and React (`MediaCard`, `MediaThumb`),
  and a chart palette (`--chart-1` to `--chart-8` plus grid, axis and label), every value an alias of a brand token
  (B-004).
- MIT licence for the code and documentation, and `TRADEMARKS.md`, which keeps the CoachSteff name, logos and the
  "Designed by CoachSteff" signature reserved. The repository is public (B-005).
- Release process, this changelog and version tags (B-008).
- The CoachSteff logo, a link to CoachSteff.live and badges at the top of the README (B-007).

### Changed

- The signature rule applies to Steff's own products only; anyone else building on the system leaves it out (B-005).
- The design system moved from `CS-Workx/ui-design-system` to `CoachSteff/designed-by-coachsteff`; the package is now
  `@coachsteff/designed-by-coachsteff` (B-005).

### Removed

- Names of Steff's other apps from the README, the AI rules, the templates and code comments (B-006).

## [1.0.0] - 2026-12-13

### Added

- The Designed by CoachSteff design system: tokens for colour, type, space, radii, shadows, motion and the app layer;
  Tailwind v4 theme and v3 preset; React components and the same pieces in plain CSS; the AI design rules and the app
  framework; four app templates; the live style guide; the token and contrast check; the status bar signature.

[Unreleased]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v3.0.1...HEAD
[3.0.1]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v3.0.0...v3.0.1
[3.0.0]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v2.0.0...v3.0.0
[2.0.0]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v1.1.2...v2.0.0
[1.1.2]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v1.1.1...v1.1.2
[1.1.1]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/CoachSteff/designed-by-coachsteff/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/CoachSteff/designed-by-coachsteff/releases/tag/v1.0.0

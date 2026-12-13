<p align="center">
  <a href="https://coachsteff.live">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="assets/brand/coachsteff-logo-white.svg">
      <img src="assets/brand/coachsteff-logo-black.svg" alt="CoachSteff" width="360">
    </picture>
  </a>
</p>

<h1 align="center">Designed by CoachSteff</h1>

<p align="center">
  The design system behind every CoachSteff site and app. By Steff Vanhaverbeke, <a href="https://coachsteff.live">CoachSteff.live</a>.
</p>

<p align="center">
  <a href="https://github.com/CoachSteff/designed-by-coachsteff/releases"><img alt="Release" src="https://img.shields.io/github/v/release/CoachSteff/designed-by-coachsteff?color=00BFFF&label=release"></a>
  <a href="LICENSE"><img alt="Licence: MIT" src="https://img.shields.io/github/license/CoachSteff/designed-by-coachsteff?color=659E2E"></a>
  <a href="TRADEMARKS.md"><img alt="Brand: all rights reserved" src="https://img.shields.io/badge/brand-all%20rights%20reserved-393939"></a>
  <a href="https://semver.org"><img alt="Semantic Versioning" src="https://img.shields.io/badge/semver-2.0.0-393939"></a>
  <a href="https://github.com/CoachSteff/designed-by-coachsteff/actions/workflows/check.yml"><img alt="Check" src="https://img.shields.io/github/actions/workflow/status/CoachSteff/designed-by-coachsteff/check.yml?branch=main&label=check"></a>
  <a href="CHANGELOG.md"><img alt="Keep a Changelog" src="https://img.shields.io/badge/changelog-keep%20a%20changelog-393939"></a>
  <br>
  <a href="#approved-contrast-exceptions"><img alt="Contrast: WCAG 2 AA checked" src="https://img.shields.io/badge/contrast-WCAG%202%20AA%20checked-659E2E"></a>
  <a href="docs/index.html"><img alt="Light and dark" src="https://img.shields.io/badge/themes-light%20%7C%20dark-393939"></a>
  <a href="tokens/theme.css"><img alt="Tailwind CSS v4" src="https://img.shields.io/badge/Tailwind%20CSS-v4-38BDF8?logo=tailwindcss&logoColor=white"></a>
  <a href="components/react"><img alt="React 18+" src="https://img.shields.io/badge/React-18%2B-149ECA?logo=react&logoColor=white"></a>
  <a href="components/react"><img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-source-3178C6?logo=typescript&logoColor=white"></a>
  <a href="TRADEMARKS.md"><img alt="Fonts: OFL 1.1" src="https://img.shields.io/badge/fonts-OFL%201.1-393939"></a>
  <br>
  <a href="CONTRIBUTING.md"><img alt="Educational example" src="https://img.shields.io/badge/purpose-educational%20example-7E00FF"></a>
  <a href="CONTRIBUTING.md"><img alt="Contributions: not accepted" src="https://img.shields.io/badge/contributions-not%20accepted-A61C38"></a>
</p>

> **An example for educational purposes.** This is the real design system behind CoachSteff's own work, published so
> others can learn from it. Copy it freely and make it your own; please do not contribute to it. No issues or pull
> requests, see [CONTRIBUTING.md](CONTRIBUTING.md).

The design language behind every CoachSteff site and app, and every new vibe-coded project. This repository is the
**master**: tokens,
components and the AI design rules live here, and projects take them from here. Never change a token inside a
project; change it here and re-sync.

**See it live at [design.coachsteff.live](https://design.coachsteff.live)**: the style guide (with a light/dark switch)
and the [app templates](https://design.coachsteff.live/templates/). Offline, open [docs/index.html](docs/index.html) in a
browser.

## The language in one paragraph

Warm paper, honest ink, one signature blue. Calm, direct and human, never hype. A CoachSteff screen feels like a
well-made notebook, not a cockpit: generous whitespace on websites, quiet density in tools, soft corners, hairline
borders, low warm shadows, and exactly one thing in blue that asks to be clicked.

## Colour

![The CoachSteff palette in light and dark mode, and the six state colours](assets/palette.svg)

**One accent.** Signature blue `#00BFFF` is the only accent, in both modes: primary buttons, links, focus, selection,
eyebrows, badges, the active nav item. Its hover is `#0A9BD4`, its soft sky tint `#E3F4FB` (dark `#1E4250`).

**Warm neutrals.** Light mode is paper `#FBF9F6` with an alternating tint `#F0EBE2`, white cards and warm hairlines.
Dark mode is charcoal, not black: `#393939` and `#2B2B2B` with `#474747` cards. Text is ink in three strengths.

**One meaning per colour.** The supporting colours are states, never decoration, and always come with a label or icon:

| State | Colour | Meaning |
|---|---|---|
| live | Leaf `#659E2E` | running, connected, published |
| queued | Sunflower `#FFCC01` | waiting, scheduled (the only fill with dark text) |
| active | Orange `#F37A21` | in progress, needs attention |
| failed | Crimson `#A61C38` | error, warning, destructive |
| agent | Purple `#7E00FF` | the AI or an agent did this |
| idea | Lime `#AED002` | draft, idea, not started |

Two brand gradients, *organic* (crimson, orange, lime, blue) and *technic* (crimson, purple, blue), appear at most once
per page.

<a id="approved-contrast-exceptions"></a>**Approved contrast exceptions.** White on `#00BFFF`, blue text on light backgrounds, and white on lime, orange and
leaf are below WCAG AA. Steff approved these as brand exceptions on 9 October 2026. `npm run check` reports them
without failing; every other pairing must pass AA in both modes.

## Type

**Fraunces** (a warm humanist serif) for headings, card titles and screen titles. **Inter** for everything else. The
scale is 12, 14, 16, 18, 22, 28, 36, 48 px; the hero grows to 60 and 68 px. Headings are semibold with slightly tight
tracking on a 1.15 line height; body text runs at 1.6 and never wider than 68 characters. Eyebrows and labels are
small, uppercase and widely tracked.

## Space, shape, depth, motion

| | |
|---|---|
| Spacing | 4 px grid: 4, 8, 12, 16, 24, 32, 48, 64, 96 |
| Corners | 6 px chips, 10 px buttons/fields/menus, 16 px cards and dialogs, full pill for CTAs, badges and status |
| Borders | 1 px warm hairline on every card, field and panel |
| Shadows | soft, low, warm grey; a stronger one with an outline for menus in dark mode |
| Motion | 180 ms, `cubic-bezier(0.2, 0.6, 0.2, 1)`, buttons press down 1 px, nothing bounces |
| Focus | ink edge plus a 3 px blue ring, always visible |
| Layout | website 1100 px wide, sections alternate paper tints; apps have a 15rem sidebar, a 3.25rem top bar and a 2rem status bar |

## Existing apps keep their colours

When an app has already determined colours, they stay exactly as they are: its palette, label colours, status
colours that mirror another system, chart and data colours that match other parts of the product. Moving an app onto this system means tokens for everything it
has not decided yet, never recolouring what it has. This is rule 12 in `ai-context/DESIGN_RULES.md` and it beats the
other colour rules.

## UX principles

1. **One primary action per view.** Exactly one blue button; the rest are secondary or quiet.
2. **Colour is never the only signal.** Every state carries a label or icon too.
3. **Light and dark from day one.** Follow the OS, allow an override, no flash of the wrong theme.
4. **Two densities, one language.** Websites breathe (16 px text, 48 px pill CTAs, 32 px card padding); tools are
   compact (12 to 14 px text, small rounded buttons, 16 px card padding). Same colours, fonts, corners and shadows.
5. **Calm motion.** Colour and border transitions only, and none at all under reduced motion.
6. **Touch is first-class.** 44 px targets and 16 px field text on touch screens.
7. **Honest words.** Direct, warm, plain; no hype, no emoji; EN, NL and FR where the audience is Belgian.
8. **Signed.** Every product Steff makes carries "Designed by CoachSteff", always in English: last in a website's
   footer, bottom right in an app's status bar. Building on this system yourself? Leave the signature out (see
   [TRADEMARKS.md](TRADEMARKS.md)).

## App framework

Websites are covered above; apps get a framework of their own, distilled from two CoachSteff apps:
[ai-context/APP_FRAMEWORK.md](ai-context/APP_FRAMEWORK.md). It fixes the five regions of an app screen (sidebar, top
bar, view, panel, status bar), the order of everything in the sidebar and the top bar, how panels fold into rails,
the standard menus, lists with bulk actions, filters, settings, the assistant, undo versus confirm, and the standard
words in EN, NL and FR.

**Open [templates/index.html](templates/index.html)** for four working templates built from it: a canvas studio, an AI
workspace, a library and settings with About. They are plain HTML on `components/html/app.css` and `app.js`, so they
open from disk; serve the folder (`python3 -m http.server 4160`) for the full experience. Copy one as the starting
point of a new app; in React, write the same markup as JSX with the same class names, because the React components do
not cover panels, rails, document lists or the assistant. Section 0 of the framework is the procedure: fill in the
shell map, copy the template, run the shell audit (`node scripts/audit-shell.mjs <url>`, light and dark), and compare
screenshots with [docs/reference/](docs/reference/).

## What is in here

Everything under `docs/`, `templates/`, `tokens/`, `components/` and `assets/` is also published at
[design.coachsteff.live](https://design.coachsteff.live) on every push to `main`.

```
tokens/
  variables.css        the master tokens: colour, type, space, radii, shadows, motion, app layer, chart palette
  theme.css            Tailwind v4 mapping (bg-card, text-fg-soft, border-line, bg-brand, live, failed …)
  tailwind.preset.js   the same for projects still on Tailwind v3
  theme-init.js        applies the saved light/dark choice before first paint
components/
  react/               Button, Card, MediaCard/MediaThumb, Field/Input, Badge, StatusPill, Segmented, AppShell, StatusBar, StatusItem, NavItem, Topbar,
                       ThemeSwitch, Eyebrow, SigRule, Section, SiteFooter, DesignedByCoachSteff
  html/base.css        the same pieces as plain CSS classes, for sites without a build step
  html/designed-by.html  copy-paste signature
  html/app.css         app patterns: shell, sidebar, top bar, menus, panels, rails, lists, settings, assistant
  html/app.js          their behaviour (theme, language, collapse, menus, tabs, selection) and the lucide icons
  html/shell-audit.js  checks in a rendered page that the app's shell is the template's shell
ai-context/
  DESIGN_RULES.md      the blueprint for AI agents: paste it into every new project
  APP_FRAMEWORK.md     how an app is put together: regions, patterns, behaviour, standard words
  .cursorrules         pointer for Cursor
  AGENTS.snippet.md    the section to add to a project's AGENTS.md or CLAUDE.md
assets/brand/          CoachSteff logos (black, white, compound), icon, single-colour wordmark
docs/index.html        live style guide
docs/reference/        the templates at 1440 x 900, light and dark: what an app shell looks like
templates/             four app templates: canvas studio, AI workspace, library, settings
scripts/check.mjs      token and contrast check (npm run check)
scripts/add-to-project.mjs  puts the AI rules into a project
scripts/audit-shell.mjs  runs the shell audit on a running app, light and dark, with screenshots (npm run audit -- <url>)
```

## Use it in a new project

### React + Vite + Tailwind v4 (the default stack)

1. Put the AI rules in place, so every agent in the new project follows them:

   ```bash
   node ~/Developer/designed-by-coachsteff/scripts/add-to-project.mjs ~/Developer/my-new-app
   ```

2. Install the design system and the two fonts:

   ```bash
   npm i github:CoachSteff/designed-by-coachsteff @fontsource-variable/inter @fontsource-variable/fraunces
   ```

3. Your main CSS file (for example `src/index.css`):

   ```css
   @import "tailwindcss";
   @import "@fontsource-variable/inter";
   @import "@fontsource-variable/fraunces";
   @import "@coachsteff/designed-by-coachsteff/tokens/variables.css";
   @import "@coachsteff/designed-by-coachsteff/tokens/theme.css";
   @source "../node_modules/@coachsteff/designed-by-coachsteff/components/react";
   ```

4. Copy `node_modules/@coachsteff/designed-by-coachsteff/tokens/theme-init.js` to `public/` and load it first in
   `index.html`: `<script src="/theme-init.js"></script>`.

5. Build with the components:

   ```tsx
   import { AppShell, SidebarBrand, NavItem, Topbar, Card, CardTitle, Button, StatusPill,
            ThemeSwitch, CoachSteffMark, DesignedByCoachSteff } from '@coachsteff/designed-by-coachsteff/react'

   export function App() {
     return (
       <AppShell
         sidebar={<>
           <SidebarBrand mark={<CoachSteffMark className="size-7" />} name="My App" sub="Studio" />
           <nav className="flex flex-col gap-0.5 p-2"><NavItem href="/" active>Overview</NavItem></nav>
           <div className="mt-auto p-4"><DesignedByCoachSteff /></div>
         </>}
         topbar={<Topbar title="Overview" actions={<><StatusPill tone="live">Live</StatusPill><ThemeSwitch /></>} />}
       >
         <Card><CardTitle>Hello</CardTitle><Button variant="primary" size="sm">Start</Button></Card>
       </AppShell>
     )
   }
   ```

The components ship as TypeScript source. Vite compiles them as is; in Next.js add
`transpilePackages: ['@coachsteff/designed-by-coachsteff']` to `next.config`. The repository is public, so `npm i` needs no
GitHub login.

### Plain HTML (no build step)

Copy `tokens/variables.css`, `tokens/theme-init.js`, `components/html/base.css` and the snippet in
`components/html/designed-by.html` into the site, then:

```html
<script src="theme-init.js"></script>
<link rel="stylesheet" href="variables.css">
<link rel="stylesheet" href="base.css">
```

Self-host Inter and Fraunces (files from the `@fontsource` packages or google-webfonts-helper). Avoid the Google Fonts
CDN in production for EU privacy reasons. `docs/index.html` shows every class in use.

### Vibe coding with an agent

After step 1 the project has `DESIGN_RULES.md`, a `.cursorrules` pointer, and a Design section in `AGENTS.md` or
`CLAUDE.md`. Start your first prompt with: *"Follow DESIGN_RULES.md."* The rules end with a checklist the agent runs
before handing a screen over. For an app, say *"Follow APP_FRAMEWORK.md section 0"*: the agent fills in the shell
map, copies the template's markup and is done only when the shell audit passes.

### An existing app that carries a copy of the tokens

An app that once copied `tokens/variables.css` into its own source can take the tokens from a pinned release
instead, with no visible change. Prove "no visible change" by measuring it, before and after.

1. **Capture the before**, on the untouched app: build it, serve the build, and script a headless browser to (a)
   dump every `--*` custom property computed on `:root`, in light and in dark, and (b) screenshot the main screens
   in both themes, at one fixed viewport, with a model or demo loaded so the screens have content. Make every
   frame deterministic: pause anything that animates, refit canvases. Run the capture twice and compare the two: what
   still differs is your noise floor.
2. **Install a pinned tag**, never the moving default branch:

   ```bash
   npm i github:CoachSteff/designed-by-coachsteff#v3.0.0
   ```

3. **Compare the copy with the package.** Diff the app's copy against
   `node_modules/@coachsteff/designed-by-coachsteff/tokens/variables.css`. Every value they share must be identical;
   if one is not, stop and settle it in the design system first. The package may define more tokens than the copy
   did: check none of them has a name the app also sets itself. Where one does, the app's value must win, which it
   does as long as the app's own stylesheet is imported after the package.
4. **Replace the copy with the import**, keeping the app's own tokens after it, and delete the copy:

   ```css
   @import "@coachsteff/designed-by-coachsteff/tokens/variables.css";  /* was: @import "./styles/tokens.css"; */
   @import "./styles/app.css";                                          /* the app's own tokens, unchanged */
   ```

   Leave the app's own Tailwind mapping (`@theme`) as it is.
5. **Keep the app's own colours** (rule 12): loop, chart, status and label colours and anything else the app set
   itself stay exactly as they are. `git diff` on those files must come back empty.
6. **Repoint tests** that read the old file from disk to
   `node_modules/@coachsteff/designed-by-coachsteff/tokens/variables.css`, then run the app's tests, typecheck and
   build.
7. **Capture the after** with the same script, and compare: the custom-property dumps with a diff (0 changed
   values; tokens the package adds and the app never uses are listed, not counted), the screenshots pixel by pixel (0
   differing pixels beyond the noise floor of step 1, or every difference explained).
8. **Record it** as a line in the app's changelog, naming the pinned version.

## Releases

Versions follow [Semantic Versioning](https://semver.org) and every release is a tag with notes on the
[releases page](https://github.com/CoachSteff/designed-by-coachsteff/releases). Pin one in a project with `npm i github:CoachSteff/designed-by-coachsteff#v3.0.0`.
What changed is in [CHANGELOG.md](CHANGELOG.md); how a release is made, and what counts as major, minor or patch, is
in [RELEASING.md](RELEASING.md).

## Licence

This is an educational example: copy and adapt it, but do not contribute to it ([CONTRIBUTING.md](CONTRIBUTING.md)).

The code and documentation are [MIT](LICENSE): use, change and share them freely, keeping the copyright notice. The
CoachSteff name, logos, mark and the "Designed by CoachSteff" signature are not part of that licence; see
[TRADEMARKS.md](TRADEMARKS.md). The fonts (Inter and Fraunces) are installed separately under the SIL Open Font
License 1.1.

## Changing the design system

1. Edit `tokens/variables.css` (or a component), never a copy in a project.
2. Run `npm run check`: every token is present, every pairing passes AA except the approved exceptions, no undefined
   variables, and the accent is still `#00BFFF`.
3. Look at `docs/index.html` in light and dark.
4. Commit, push, then update the projects (`npm update @coachsteff/designed-by-coachsteff`, or re-copy for plain HTML sites).

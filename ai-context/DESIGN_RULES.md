# Design rules: Designed by CoachSteff

You are building UI for a CoachSteff product. Every screen must look and behave as if it came from the same hand as
CoachSteff.live. These rules are not suggestions. When a rule and a
request conflict, follow the rule and say so.

**Existing app colours come first.** When an app has already determined colours, they stay exactly as they are. This
is rule 12 below and it beats every other rule in this file for those colours.

Source of truth: `CoachSteff/designed-by-coachsteff`. Tokens live in `tokens/variables.css`; components in
`components/react` (React + Tailwind v4) and `components/html/base.css` (plain HTML). Never redefine a token in the
project. If something is missing, add it upstream, not locally.

## 1. The feel in one paragraph

Warm paper, honest ink, one signature blue. Calm, direct and human, never hype. A CoachSteff screen feels like a
well-made notebook, not a cockpit: generous whitespace on websites, quiet density in tools, soft corners, hairline
borders, low warm shadows, and exactly one thing in blue that asks to be clicked.

## 2. Hard rules (never break)

1. **No literal colours.** Never write a hex, rgb or Tailwind palette colour (`bg-blue-500`, `text-gray-600`, `#fff`)
   in a component. Use the semantic utilities below or `var(--color-*)`. The only exception is `text-white` on a
   supporting-colour fill.
2. **One accent.** Signature blue `#00BFFF` (`brand`) is the only accent: primary buttons, links, focus, selection,
   eyebrows, the active nav item, badges. Never introduce a second accent colour, never use blue for decoration.
3. **One primary action per view.** One `primary` button. Everything else is `secondary` (website) or `quiet` (app).
4. **One meaning per colour, never colour alone.** Supporting colours are states, each with a fixed meaning (table in
   section 3). Every state also carries a label or an icon. Never use a supporting colour as decoration.
5. **Light and dark from day one.** Follow the OS by default; allow `<html data-theme="light|dark">` to override. Load
   `tokens/theme-init.js` in `<head>` so there is no flash. Every colour comes from a token that already handles both
   modes, so you never write `dark:` variants for colour.
6. **Fonts:** Fraunces for headings (h1 to h3, card titles, top-bar titles, the product name), Inter for everything
   else. Self-host them (`@fontsource-variable/fraunces`, `@fontsource-variable/inter`). No Google Fonts CDN in
   production (EU privacy).
7. **Focus is always visible:** `:focus-visible` gets `box-shadow: var(--focus-ring)` (ink edge + blue ring). Never
   `outline: none` without it.
8. **Touch:** every control is at least 44 x 44 px on a coarse pointer; fields use 16 px text there (Safari zoom).
9. **Reduced motion:** all animation and transition collapses under `prefers-reduced-motion: reduce`.
10. **The signature is mandatory on Steff's own products, and only there.** Every product Steff makes shows "Designed
    by CoachSteff", always in English: websites last in the footer, apps bottom right in the status bar (see section 7).
    A product anyone else builds on this system leaves it out (see `TRADEMARKS.md`).
11. **No emoji in the interface.** Icons come from `lucide-react` (stroke 2, 16 px in app UI, 20 px on websites).
12. **Keep colours an app has already determined.** Any colour an existing app already uses with intent stays exactly
    as it is: its palette, label and category colours, status colours that mirror another system, chart, loop and
    diagram colours, a theme it ships. This beats rules 1, 2 and 4 for those colours. Never recolour, "harmonise",
    neutralise or swap them for a design-system token with a different value, not even to make two apps match.
    Applying this system to an existing app means: tokens for everything the app has not decided yet, and the app's
    own colours kept as they are. Where such a colour is still a literal, move it into an app-level token with the
    same value (`--app-label-project: #659E2E`), and write down in the app's README what each colour means and where
    it comes from. If an existing colour fails contrast or clashes with a state colour on the same screen, say so and
    leave the decision to Steff; do not change it yourself.

## 3. Colour

Use these Tailwind utilities (Tailwind v4 with `tokens/theme.css`). Plain CSS: the token in the right-hand column.

| Role | Utility | Token |
|---|---|---|
| Page background | `bg-canvas` | `--color-paper` (#FBF9F6 / #393939) |
| Alternating section, sidebar, tracks | `bg-canvas-alt` | `--color-paper-alt` (#F0EBE2 / #2B2B2B) |
| Card, field | `bg-card` | `--color-surface` (#FFFFFF / #474747) |
| Dialog, popover | `bg-raised` | `--surface-raised` |
| Hairline | `border-line` | `--color-border` |
| Hover / emphasised border | `border-line-strong` | `--color-border-strong` |
| Primary text | `text-fg` | `--color-ink` |
| Secondary text | `text-fg-soft` | `--color-ink-soft` |
| Muted, placeholder, label | `text-fg-faint` | `--color-ink-faint` |
| Accent fill / link / focus | `bg-brand`, `text-brand` | `--color-signature` #00BFFF |
| Accent hover | `bg-brand-strong` | `--color-signature-strong` #0A9BD4 |
| Sky tint (callouts, badges, selection) | `bg-brand-soft` | `--color-signature-soft` |
| Text on blue | `text-on-brand` | white (approved brand exception) |
| Success / error text | `text-ok`, `text-bad` | `--color-success`, `--color-error` |

States (fills are the same in both modes):

| Meaning | Utility | Colour | Text on a solid fill |
|---|---|---|---|
| Live, connected, published | `live` | Leaf #659E2E | white |
| Queued, waiting, scheduled | `queued` | Sunflower #FFCC01 | `text-on-queued` (ink, never white) |
| Active, in progress, needs attention | `active` | Orange #F37A21 | white |
| Failed, warning, destructive | `failed` | Crimson #A61C38 | white |
| AI / agent did this | `agent` | Purple #7E00FF | white |
| Idea, draft, not started | `idea` | Lime #AED002 | white |

Prefer soft fills (`bg-failed/12 text-fg`) over solid fills; solid only for small chips. The brand gradients
(`--gradient-organic`, `--gradient-technic`) are for a hero band or an illustration at most once per page, never behind
body text.

Charts that must tell several series apart take the chart palette (`tokens/variables.css`) when the app has not
already coloured them; an app's own series colours stay (rule 12). The series go in this order, so the first series is
always the blue and a series keeps its colour across every chart of a screen:

| Series | Token | Utility | Colour |
|---|---|---|---|
| 1 (the main one) | `--chart-1` | `stroke-chart-1`, `fill-chart-1`, `bg-chart-1` | Signature #00BFFF |
| 2 | `--chart-2` | `…-chart-2` | Purple #7E00FF |
| 3 | `--chart-3` | `…-chart-3` | Leaf #659E2E |
| 4 | `--chart-4` | `…-chart-4` | Orange #F37A21 |
| 5 | `--chart-5` | `…-chart-5` | Crimson #A61C38 |
| 6 | `--chart-6` | `…-chart-6` | Sunflower #FFCC01 |
| 7 | `--chart-7` | `…-chart-7` | Lime #AED002 |
| 8 | `--chart-8` | `…-chart-8` | Signature strong #0A9BD4 |

Chrome: `--chart-grid` (gridlines), `--chart-axis` (axis, hover rule), `--chart-label` (ticks), `--chart-title`
(title, values), `--chart-muted` ("other", no data), `--chart-gap` (the edge between touching marks). Every one is an
alias of a brand token, so a chart follows light and dark by itself. A chart with one series stays in ink tones with
blue for the highlighted item (APP_FRAMEWORK section 8). A chart labels every series (legend, direct label or
tooltip), because colour is never the only signal. Past eight series, split or group the chart. In React,
`CHART_SERIES`, `CHART_CHROME` and `chartColour(i)` hand out the same values.

## 4. Typography

| Use | Font | Size | Weight | Notes |
|---|---|---|---|---|
| Hero h1 (website) | Fraunces `font-serif` | 48 px, 60 px from 768, 68 px from 1024 | 600 | `tracking-tight`, max 16ch |
| h1 / h2 / h3 | Fraunces | `text-3xl` 36 / `text-2xl` 28 / `text-xl` 22 | 600 | line-height 1.15 |
| Top-bar screen title (app) | Fraunces | `text-lg` 18 | 600 | `tracking-tight` |
| Lead | Inter | `text-lg` 18 | 400 | `text-fg-soft` |
| Body (website) | Inter | `text-base` 16 | 400 | line-height 1.6, max width 68ch (`max-w-measure`) |
| Body (app) | Inter | `text-sm` 14 | 400 | |
| Dense app text, buttons, pills | Inter | `text-xs` 12 | 500 to 600 | |
| Label above a field | Inter | `text-sm` | 500 | `text-fg-soft` |
| Eyebrow | Inter | `text-sm` | 600 | uppercase, `tracking-[0.04em]`, `text-brand` |
| Section label (app) | Inter | `text-xs` | 600 | uppercase, `tracking-wider`, `text-fg-faint` |

Numbers in tables and metrics use `.tabular`. Sentence case everywhere except eyebrows, labels and badges.

## 5. Space, shape, depth, motion

- **Spacing:** 4 px grid only: 4, 8, 12, 16, 24, 32, 48, 64, 96 (`gap-1 … p-24`). No odd values like 5, 7, 18 px.
- **Radii:** `rounded-sm` 6 px (tiny chips, inner segments), `rounded-md` 10 px (buttons in apps, fields, menus),
  `rounded-lg` 16 px (cards, dialogs, panels), `rounded-full` (website CTAs, badges, status pills, avatars). Never
  square corners, never more than 16 px except pills.
- **Borders:** 1 px `border-line` on every card, field and panel. Secondary website buttons use 1.5 px.
- **Shadows:** soft, low, warm grey. `shadow-sm` on cards, `shadow-md` on the one featured card, `shadow-menu` on
  menus, popovers and dialogs. Never coloured shadows, never glow.
- **Motion:** 180 ms with `ease-brand` (`cubic-bezier(0.2, 0.6, 0.2, 1)`) for colour, border and shadow changes.
  Buttons press down 1 px (`active:translate-y-px`). No bounce, no parallax, no entrance animations on content. Loading
  is a skeleton or a subtle pulse, never a spinner over the whole screen.
- **Hover:** buttons darken (`bg-brand-strong`) or their border goes to ink/blue; rows and nav items get a faint
  `bg-card/60`; links go from blue to blue-strong. Nothing jumps, grows or moves sideways.

## 6. Layout

**Website density** (marketing sites, landing pages, docs):

- Container `max-w-page` (1100 px) with `px-6`, centred.
- Sections `py-16`, alternating `bg-canvas` and `bg-canvas-alt`. Hero `pt-24 pb-16`.
- Section opener: Eyebrow, then h2 in Fraunces, then optionally the `SigRule` (short 64 x 4 px blue bar), then a Lead.
- Cards: `rounded-lg p-8`, three across from 768 px (`grid md:grid-cols-3 gap-4`).
- CTA buttons: pill, 48 px tall (`Button size="lg"`).
- Footer: `border-t border-line py-12 text-sm text-fg-soft`, ends with the signature.

**App density** (studios, dashboards, tools):

- `AppShell`: sidebar 15rem on `bg-canvas-alt` with a right hairline; top bar 3.25rem with a bottom hairline and a
  Fraunces title; content on `bg-canvas` with `p-4 lg:p-6`; status bar 2rem across the bottom with the signature
  bottom right.
- Sidebar top: `SidebarBrand` (mark, Fraunces product name, small uppercase sub-label). Active nav item: raised card
  (surface background, small shadow), never a coloured bar on its edge.
- Cards `rounded-lg p-4`, `gap-2` to `gap-4` between things. Buttons `size="sm"`, `rounded-md`, text 12 px.
- Status in the top bar: `StatusPill` (dot + label). Command palette on Cmd+K for anything with more than five screens.
- Below 768 px the sidebar collapses; nothing scrolls horizontally.
- Wide screens use their width: no `max-w-*` centred column on an app screen. From `xl:` (1280 px) a side column
  sits next to the content, from `wide:` (1920 px) card grids gain a column, from `ultra:` (2400 px) the screen gains
  one more column. Breakpoint tokens in `tokens/theme.css`.

**App structure** (sidebar order, top bar order, panels and rails, menus, lists and bulk actions, settings, the
assistant, undo and confirm, standard words in EN/NL/FR) is in [APP_FRAMEWORK.md](APP_FRAMEWORK.md). Follow it for any
app screen; `templates/` in the design system has a working example of each pattern. Start with its section 0: an app
follows this system when its shell is the template's markup, proven by the shell audit and screenshots, not when its
own layout has taken over the tokens.

## 7. The "Designed by CoachSteff" signature

Every product Steff makes carries it, always last, always quiet. It is her signature, not part of the MIT licence:
anyone else building on this system leaves it out, or puts their own in the same place, and does not use the CoachSteff
logos (`TRADEMARKS.md`).

- **Website:** the last item in the footer: `<DesignedByCoachSteff />` (React) or the snippet in
  `components/html/designed-by.html`.
- **App:** in the bottom-right corner of the status bar, which every app has (`StatusBar` in React adds it; plain
  HTML: the `.designed-by` link as the last child of `.statusbar`). Never in the sidebar. Also as the full block in
  Settings > About: `<DesignedByCoachSteff variant="card" product="Product name" lang="en|nl|fr" />`.
- **Always English.** "Designed by CoachSteff" is never translated, whatever the interface language. In the About
  card only the sentence under it and the link follow the language.
- Ink, never blue. The mark follows the text colour (black in light, paper in dark). Link to https://coachsteff.live.
- **Copy it, never retype it.** The signature is the snippet (`components/html/designed-by.html`) or the component
  (`DesignedByCoachSteff`, which `StatusBar` adds): the mark, the words and the link together. The words typed into a
  span, without the mark or the link, is not the signature. The shell audit checks this (APP_FRAMEWORK section 0).
- The status bar is always visible on the web. A desktop app may hide it through View > Status Bar (section 6 of
  APP_FRAMEWORK.md); the About card is then where the signature stays visible.

## 8. Components: use these, do not reinvent

React (`@coachsteff/designed-by-coachsteff/react`): `Button`, `ButtonLink` (variants primary, secondary, quiet, danger; sizes
lg, md, sm, xs), `Card`, `CardTitle`, `SectionLabel`, `Callout`, `Field` + `Input`, `Textarea`, `Select`, `Checkbox`,
`Badge`, `StatusPill`, `MediaCard` + `MediaThumb`, `Segmented` + `SegmentedOption`, `Eyebrow`, `SigRule`, `Lead`, `Container`, `Section`,
`AppShell`, `StatusBar`, `StatusItem`, `SidebarBrand`, `NavItem`, `Topbar`, `ThemeSwitch`, `CoachSteffMark`, `DesignedByCoachSteff`, `SiteFooter`.

Plain HTML (`components/html/base.css`): `.container`, `.section`, `.section--tint`, `.hero`, `.eyebrow`, `.lead`,
`.sig-rule`, `.btn` + `--primary|--secondary|--quiet|--danger|--sm|--md`, `.card`, `.card--feature`, `.card--app`,
`.media-card` + `.media-thumb` (`--square`, `--row`), `.media-grid`, `.tier-badge`, `.badge` + `--live|--queued|--active|--failed|--agent|--neutral`, `.status` + same modifiers,
`.callout`, `.form`, `.field`, `.label`, `.input`, `.textarea`, `.checkbox`, `.segmented`, `.app` shell,
`.nav-item`, `.footer`, `.designed-by`.

App patterns in plain HTML (`components/html/app.css` + `app.js`): `.shell`, `.sidebar`, `.brand`, `.topbar`,
`.search`, `.icon-btn`, `.avatar`, `.menu`, `.panel` + `.rail`, `.tabs`, `.chip`, `.tag`, `.row`, `.bulkbar`, `.tile`,
`.empty`, `.canvas` + `.float`, `.drawer`, `.thread` + `.msg`, `.composer`, `.settings`, `.statusbar`, `.dialog`,
`.toast`. Icons: `<svg class="i" data-i="plus"></svg>`.

**An app shell is always built from the app patterns, in React too.** The React `AppShell`, `NavItem`, `Topbar` and
`StatusBar` cover a sidebar, a top bar, a view and a status bar only: no document lists with their `…` menu, no
panels, rails, assistant, tabs or drawer. So a React app writes the template's markup as JSX with the class names of
`app.css` (APP_FRAMEWORK section 0) and uses the React components inside the view and the panels. Never rebuild a
shell pattern under a name of your own.

A picture of a video, an episode or a post always sits in a media thumbnail: a fixed 16:9 (or square) box on
`bg-canvas-alt` with a faint placeholder icon, the image `object-cover` on top and hidden when it fails to load, so a
grid never jumps and never shows a broken image.

When you need something new (a table, a dialog, a tab bar), build it from the same parts: `bg-card` or `bg-raised`,
`border-line`, `rounded-md` or `rounded-lg`, `shadow-menu` if it floats, Inter `text-sm`, a Fraunces title if it has one.
Dialogs sit on `--overlay`, are `max-w-md rounded-lg border border-line bg-raised p-5 shadow-menu`, and always confirm
destructive actions with a `danger` button.

## 9. Words on screen

Direct, warm, plain. Short sentences, active voice, no jargon, no hype, no exclamation marks, no emoji. Buttons say what
happens ("Save draft", not "Submit"). Empty states say what to do next. Errors say what went wrong and how to fix it.
Interfaces ship in EN, NL and FR where the product is for Belgian audiences; NL is Flemish and informal ("je").

## 10. Before you hand over

Check every new screen against this list:

- [ ] No hex, rgb or Tailwind palette colour in the code
- [ ] Exactly one primary (blue) action in view
- [ ] Looks right in light and dark (toggle `data-theme`)
- [ ] Headings in Fraunces, everything else in Inter
- [ ] Spacing on the 4 px grid, radii 6 / 10 / 16 / pill only
- [ ] Every state has a label or icon, not only a colour
- [ ] Keyboard: every control reachable, focus ring visible
- [ ] Works at 375 px wide and on touch (44 px targets)
- [ ] Steff's product: "Designed by CoachSteff" present, in English (apps: bottom right of the status bar); anyone else's: absent
- [ ] Colours the app had already determined are unchanged
- [ ] App screens: the shell audit passes in light and dark (APP_FRAMEWORK section 0)

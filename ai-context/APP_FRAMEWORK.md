# App framework: Designed by CoachSteff

How a CoachSteff **app** is put together: the regions of the screen, the patterns inside them and how they behave.
[DESIGN_RULES.md](DESIGN_RULES.md) says what things look like (tokens, type, colour); this file says where things go
and what they do. Read both. When they conflict, DESIGN_RULES.md wins.

Distilled from two CoachSteff apps, a canvas studio and an AI workspace (December 2026). Working examples: `templates/` (open
`templates/index.html`). Plain CSS in `components/html/app.css`, behaviour in `components/html/app.js`.

## 0. Follow it exactly: what that means and how to prove it

**"Exactly" means the template's structure first, its looks second.** An app follows this framework when its shell
*is* the template's shell: the same regions, the same elements in the same order, the same class names from
`components/html/app.css`. An app that keeps its own layout and swaps in the tokens has the right colours on the wrong
screen, and does not follow it. Token parity and computed-style comparisons only compare elements the app already
has; they never notice a missing Projects item, a missing assistant rail or a signature typed as plain text. Those are
the failures this section exists to prevent.

### The procedure, in this order

1. **Write the shell map** (below) in the app's own design notes before touching code, with the app's own nouns in
   every slot. A slot that does not apply says why. This is where an app with other nouns (songs, sessions, boards)
   decides what its documents, projects and sections are, instead of leaving them out.
2. **Start from the closest template and copy its markup.** `canvas-studio.html` for one document edited on a stage,
   `workspace.html` for a conversation beside the work, `library.html` for collections, `settings.html` for Settings
   and About. Load `tokens/variables.css`, `components/html/base.css` and `components/html/app.css` unchanged. In
   React, write the same markup as JSX with the same class names (`className="sidebar"`, `"nav-item nav-item--doc"`,
   `"rail"` …). Do not restyle the app's existing components to look alike, and do not prefix or rename the classes.
3. **Fill the slots with the app's content.** The app's own work goes inside `.shell__view` and inside panels; the
   regions around it stay as the template has them.
4. **Run the shell audit**, light and dark: `node node_modules/@coachsteff/designed-by-coachsteff/scripts/audit-shell.mjs <url>`
   (in this repository: `npm run audit -- <url>`). It must say `Shell audit PASS`. In a Playwright suite, load
   `components/html/shell-audit.js` with `page.addScriptTag` and assert `CoachSteffShellAudit().failures` is empty.
   Options: `--no-assistant` only for an app with no AI planned, `--no-documents` only for an app where users make
   nothing, `--no-account` only for an app without sign-in. Each option used is written in the shell map with its reason.
5. **Compare the screenshots.** `--out <folder>` saves the app at 1440 x 900 in light and dark. Put them beside the
   template's and hand both over. The template shots are `docs/reference/<template>-<light|dark>.png` in the package,
   online at https://design.coachsteff.live/docs/reference/canvas-studio-light.png and its siblings (`workspace`,
   `library`, `settings`; `-dark`). Same regions in the same places, or it is not done.

A sprint lead who briefs this work writes steps 4 and 5 into the acceptance criteria. A computed-style comparison may
be added, but it never replaces the audit and the screenshots.

### The shell map

Copy this table into the app's design notes and fill in the right-hand column.

| Slot | Template element | The app's own |
|---|---|---|
| Product name, sub-label, stage | `.brand` | |
| Create action | `.nav-item--create` "+ New …" | the thing a user makes most |
| Sections (screens) | `.nav-item` with icon | each screen of the app |
| Projects | `.nav-item` "Projects" | folders of the user's documents |
| Pinned, Recent | `.section-label` + `.nav-item--doc` | the user's documents (models, sessions, songs …) |
| Document menu | `…` on a document: Pin, Rename, Move to project, Delete | |
| Foot | Documentation, Settings | |
| Top-bar title and subtitle | `.topbar__title` | the open document and the question it answers |
| Top-bar actions | Share, language, theme, avatar | |
| View pattern | page, tabs, list, tiles, canvas (section 4) | |
| The one primary action | `.btn--primary` | one per view |
| Panels and their rails | `.panel` + `.rail` | properties, details, tools |
| Assistant | `.panel` "Assistant" + `.rail` | rightmost rail; left `.panel--start` when the user works beside a conversation |
| Drawer | `.drawer` | results, timelines, logs under the work |
| Status bar, left | `.statusbar__item` | runtime, activity, counts |
| Status bar, right | facts, then `a.designed-by` | |

**A worked example with other nouns: a music studio.** Create: `+ New song`. Sections: Studio, Arrange, Sounds.
Projects: folders of songs. Pinned and Recent: songs, each with the `…` menu (Pin, Rename, Move to project, Delete),
so there are no Rename or Delete buttons anywhere in the sidebar. Top bar: the song's name, "120 BPM · 4 parts" as the
subtitle, then Share, language, theme, avatar. View: document tabs for the song's parts (Beat, Bass, Melody) above an
editor that sits straight on the canvas, no card around it; Play is the one primary. Panels: Mixer, Piano roll and
Keyboard on the right, each closing from its header into a rail, with the Assistant rail rightmost; the timeline is
the drawer. Status bar: "Audio running", "Samples loaded", then "Designed by CoachSteff" bottom right.

### Never

Each of these has happened in a real app that was told to "follow the design system exactly". The audit rule that
catches it is in brackets.

- An app's own shell, renamed or restyled to look like the template, instead of the template's markup (S1).
- A sidebar with a heading ("Library"), a Hide button or rows of buttons (New, Rename, Delete). The sidebar holds nav
  items only; new is the create action, everything else is in the document's `…` menu (S7).
- No Projects item, or no Pinned and Recent lists, because the app's documents have another name (S4, S5).
- Panel toggles ("Mixer", "Piano roll") or a theme `<select>` in the top bar. Panels open from their rails; the theme
  is the three-icon switch (T1).
- A second title bar inside the view ("Code" with its own view switcher) repeating what the top bar and tabs say (V1).
- A bordered card around the view's content, with a bordered editor inside it: two frames a few pixels apart.
  Regions are divided by one hairline; the view's content sits on the canvas (V2).
- No assistant rail because the assistant is not built yet. An app with AI, built or planned, has the Assistant rail
  at the far right from its first version; until the assistant works, its panel says what it will do (P2).
- "Designed by CoachSteff" typed as text in a span, without the mark or the link. Copy the snippet (B1, B2).

## 1. The shell

Every app has the same five regions. Sidebar, top bar, view and status bar are required; panels and the drawer
are optional.

```
┌──────────┬───────────────────────────────────────────────┐
│          │ TOP BAR  title · subtitle      actions · ☾ · SP│
│ SIDEBAR  ├──────────────────────────────┬───────┬────────┤
│          │ VIEW (tabs, page, canvas …)  │ PANEL │ RAILS  │
│          │                              │       │        │
│          ├──────────────────────────────┤       │        │
│          │ DRAWER (optional)            │       │        │
├──────────┴──────────────────────────────┴───────┴────────┤
│ STATUS BAR  ● Runtime connected · …   Designed by CoachSteff│
└───────────────────────────────────────────────────────────┘
```

| Region | Class | Size | Job |
|---|---|---|---|
| Sidebar | `.sidebar` | 15rem, rail 3.5rem | Where you can go and what you made |
| Top bar | `.topbar` | 3.25rem | What you are looking at, and app-wide controls |
| View | `.shell__view` | the rest | The work itself |
| Panel | `.panel` | 20rem (`--wide` 24rem) | Properties, assistant, details of the selection |
| Drawer | `.drawer` | content height | Results, logs, timelines under the work |
| Status bar | `.statusbar` | 2rem | State on the left, the signature bottom right |

## 2. Sidebar

Top to bottom, always in this order:

1. **Brand**: the app mark (rounded square in signature blue, white lucide glyph), the product name in Fraunces, a
   small uppercase sub-label, and a stage badge (`Beta`, `Preview`) while it applies. Then the collapse button. A
   workspace switcher (chevron menu) sits beside the brand when the app has workspaces.
2. **Create action**: `+ New <thing>` as `.nav-item--create`: blue plus, ink label. This is not a blue button; the
   view keeps its own one primary.
3. **Sections**: the app's screens as nav items with a lucide icon. Group them with a hairline (`<hr>`) or a section
   label. A count is a small blue pill (`.nav-item__count`), only for things that need you (unread, to review).
4. **Pinned** then **Recent**: the user's documents, label only, truncated with an ellipsis. A blue dot marks the one
   that is open or unread. Hover or focus shows a `…` button that opens the document menu (section 5).
5. **Foot**: Documentation (with an external-link arrow) and Settings. The signature is not in the sidebar; it lives
   in the status bar (section 3b).

An app where users make things always has the create action, a **Projects** section and the Pinned and Recent lists,
whatever its documents are called (section 0, the shell map). The sidebar holds nav items and nothing else: no
headings, no buttons, no fields. Renaming, moving and deleting live in the document's `…` menu.

**Collapse.** The button in the sidebar head folds it to a rail of icons (Cmd+\ toggles it). The rail hides labels,
counts, section labels and the document lists; clicking the app mark expands it again. The choice is remembered.
Below 768 px the sidebar becomes a sheet that slides in from the left over a dimmed page, opened from the hamburger
in the top bar.

## 3. Top bar

Left: the **screen or document title** in Fraunces 18 px, then a one-line subtitle in soft ink: the question the
document answers, or what the screen holds ("Your models in folders, and starter models to begin from"). The subtitle
truncates and disappears below 1024 px.

Middle (optional): **global search**, with `⌘K` shown inside the field. Use it when there are more than a handful of
things to find.

Right, always in this order: document actions (a quiet `Share ▾` menu), the **language** switch (NL · EN · FR), the
**theme** switch (system · light · dark, as three icons), and the **avatar** that opens the account menu. Below 768 px
the language and theme switches move to Settings and only the avatar stays.

Layout toggles (show or hide panels) do not live in the top bar: a panel closes from its own header and opens from its
rail.

## 3b. Status bar

Every app has a status bar across the full width of the window, 2rem high, on the alternating tint with a hairline
on top (`.statusbar`, React `StatusBar`).

- **Left:** the app's state, one item each, as a dot and a word: runtime or connection ("Runtime connected"),
  activity ("No activity", "Saving…"), the workspace or document, counts that help ("6 variables · 2 loops").
- **Right:** optional quiet facts (version, account), then **"Designed by CoachSteff"** in the bottom-right corner,
  always last, always in English.
- **Visibility:** on the web (online editions, hosted apps) the status bar is always visible and cannot be hidden.
  In a desktop app (Electron, Tauri, native) it can be shown or hidden through **View > Status Bar**, a checkable
  menu item that is on by default and remembered. Plain HTML: set `<html data-platform="desktop">` and have the menu
  call `CoachSteff.setStatusBar(true|false)`. React: pass `statusbarHidden` to `AppShell` from the same menu state.
- On a phone the status bar stays, with only the most important state item and the signature.

## 4. View patterns

**One frame per region.** The regions are divided by single hairlines, and the view itself has no border, no card
and no padding frame around its content: an editor, a canvas or a table sits straight on `bg-canvas`, edge to edge
between the hairlines. Cards appear only *inside* a page (rows, tiles, settings groups), never as a box around the
whole view. The view's title is the top-bar title: a page may open its sections with a heading (`.view-head`, h2),
but a tool view (an editor, a canvas, a grid) gets no title bar of its own and no view switcher of its own; tabs and
the sidebar sections do that job.

**Page.** Scrolls inside `.shell__scroll--page`, content max 68rem, centred. A section starts with a Fraunces heading,
one sentence of soft ink, and its controls on the right (`.view-head`).

**Tabs.** When people keep several things open, the view gets document tabs (`.tabs` > `.tab-item`): icon,
label, close button. The active tab joins the page below it. Arrow keys move between tabs.

**List.** Rows (`.row`) are cards with a title, one line of preview, labels, a relative time and a status pill on the
right. Row actions are icon buttons, with `Open` as the only labelled one.

**Selection and bulk actions.** A checkbox per row and a `Select all` button. As soon as one row is selected a bulk
bar appears above the list (`.bulkbar`): "2 selected", then `Delete` (danger) and `Cancel`. Selected rows get the blue
border.

**Filters.** Status filters are chips with a count (`.chip`), one pressed at a time. A pressed chip is sky tint with a
blue border.

**Tiles.** Folders and starters are tiles (`.tile`): a preview on the alternating tint, a small uppercase kind label,
a Fraunces title, one sentence, a count.

**Empty state.** A dashed box in the middle of the space (`.empty`) that says what to do next: "Nothing here yet.
Double-click anywhere to add your first variable." Add a button only if the next step is not obvious.

**Canvas.** A dotted stage (`.canvas`). Tools float: a toolbar top left (add, comment, undo, redo), zoom bottom left
(−, %, +, fit), and the view's one primary action as a pill bottom centre (`Simulate`). Selected objects get the blue
ring. Loop marks and other content keep the colours the app gave them (section 8).

**Settings.** Grouped nav on the left, each item a title plus one line of description; one section at a time on the
right, as cards of rows: what the setting is, what it does, and its control on the right. Settings apply at once:
there is no Save button. The last group is Info > About, which ends with the "Designed by CoachSteff" card.

## 5. Menus and panels

**Menus** (`.menu`) float on `--surface-raised` with `--shadow-menu`, 10 px corners. Items have a lucide icon and a
verb. A submenu shows a chevron. Destructive items come last, after a separator, in the error colour. Menus open below
their button (beside it in the sidebar), move with the arrow keys and close on Escape or a click outside.

The standard menus, with their items in this order:

| Menu | Items |
|---|---|
| Document (`…`) | Pin, Rename, Move to project ›, ─, Delete |
| Share | Open from my …, ─, Save as file, Export as image (SVG/PNG), ─, Copy share link, Show QR code |
| Account (avatar) | name + plan, My account ↗, Documentation, Settings, ─, Sign out |
| Workspace | the workspaces with a check on the current one, ─, New workspace |

**Panels** (`.panel`) sit to the right of the view: a header with an icon, a title and a close button, a scrolling
body, an optional foot (the composer). A closed panel folds into a **rail**: a 44 px strip with the icon and a vertical
label. Open or closed is remembered per panel. A conversation that the user works *beside* is a
`.panel--start` on the left of the view. Below 1024 px a panel opens as a sheet over the view, from a top-bar icon.

## 6. The assistant

Every app with AI has the same assistant, whether in a right panel or a left column. Closed, it is the rightmost
rail: the sparkles icon and the vertical label "Assistant". The rail is there from the first version, also while the
assistant is still being built; until then its panel says in one sentence what it will do.

- An opening sentence that says what it can do and that everything it does can be undone.
- The user's messages in a sky-tint bubble, indented from the left. The assistant's messages are plain text beside a
  small round avatar with the sparkles icon in **agent purple**.
- What the assistant used (memory, sources, files) as small purple-tinted chips under its message (`.source`).
- Anything the assistant changed is marked with the agent colour and can be undone.
- The composer (`.composer`): a growing text field, a hint ("Enter to send, Shift+Enter for a new line"), an attach
  button if files are allowed, and a round blue send button. `@` picks an agent where there are several.

## 7. Feedback and safety

| Situation | Pattern |
|---|---|
| One item deleted, archived, moved | Do it at once, show a toast with **Undo** for 6 seconds |
| Several items, or anything that cannot be undone | A dialog (`.dialog`) that names what goes and says it cannot be undone; the safe choice is focused, the destructive one is a `danger` button that repeats the verb ("Delete models") |
| Something copied or saved | A toast without Undo ("Share link copied.") |
| Work running | The status pill or status bar says so; a skeleton or a subtle pulse, never a spinner over the screen |
| Connection or runtime | The status bar (section 3b): a coloured dot **and** a word ("Runtime connected") |

## 8. Colour in apps, beyond DESIGN_RULES.md

**General rule (DESIGN_RULES.md rule 12): when an app has already determined colours, keep them as they are.** That
holds for every colour the app chose, with or without a meaning attached, and it wins over everything in this
framework. Never "harmonise" an app's colours away because they differ from another app or from a template here.
For everything the app has not decided yet, the defaults below apply.

- **Status** of the app itself (running, queued, failed, connected) uses the six state colours, always as a dot or
  tint with a word (`.status`, `.badge--*`, `.statusbar__item`).
- **App-defined meaning.** Labels, categories, loop types, series and the like may carry colours the app chose,
  for example to mirror the system the app works with. Keep them exactly as the app defines them. Two examples:
  - **A tool that works with another system**: label and status colours match that system, so an item looks the same
    in both.
  - **A simulation canvas**: reinforcing (R) loops are orange and balancing (B) loops purple, the same colours as
    the loop-dominance bar of the simulation, so a loop on the canvas can be found back in the chart.
- **Write the meaning down** in the app's own README or design notes (which colour, which meaning, and where it comes
  from), use it consistently on every screen of that app, and pair the colour with a word or letter (`R1`, `prioriteit`)
  so it never carries the meaning alone.
- **Default when the app has no meaning of its own:** user-made tags are neutral (`.tag`, grey dot), canvas and chart
  content uses ink tones with blue for the selected or highlighted item. A chart that must tell several series apart takes the chart
  palette (`--chart-1` to `--chart-8`, DESIGN_RULES section 3) in order.
- **The assistant** is purple wherever the app has no other use for purple.

Hooks: a tag takes any colour through `--dot` (`<span class="tag" style="--dot: var(--color-orange)">`), a loop mark
through `--loop`.

## 9. Behaviour

- **Keyboard.** Everything reachable with Tab, focus ring always visible. `⌘K` search, `⌘\` sidebar, `⌘Z` / `⇧⌘Z`
  undo and redo, `F2` rename, `Escape` closes the top-most menu, dialog or panel. Show shortcuts in tooltips.
- **Remembered.** Theme, language, sidebar width and which panels are open survive a reload. Settings save as you
  change them.
- **Language.** NL, EN and FR from the first version for Belgian audiences. Keep labels short; Dutch and French run
  about 30% longer than English, so never size a control to its English label.
- **Responsive.** ≥2400 px (`ultra:`) one more column, ≥1920 px (`wide:`) card grids gain a column, ≥1280 px (`xl:`)
  a side column; nothing is a centred fixed-width column. ≥1024 px everything side by side. 768 to 1023 px panels become sheets. Below 768 px the sidebar is a
  sheet, the switches move to Settings, nothing scrolls sideways, every target is 44 px.

## 10. Standard words

Use these labels so every app speaks the same way. Flemish is informal (`je`). "Designed by CoachSteff" is not in
this table because it is never translated.

| EN | NL | FR |
|---|---|---|
| New model / session | Nieuw model / Nieuwe sessie | Nouveau modèle / Nouvelle session |
| Projects | Projecten | Projets |
| Pinned | Vastgepind | Épinglés |
| Recent | Recent | Récents |
| Pin / Unpin | Vastpinnen / Losmaken | Épingler / Détacher |
| Rename | Naam wijzigen | Renommer |
| Move to project | Verplaats naar project | Déplacer vers un projet |
| Delete | Verwijderen | Supprimer |
| Undo | Ongedaan maken | Annuler |
| Cancel | Annuleren | Annuler |
| Select all | Alles selecteren | Tout sélectionner |
| 2 selected | 2 geselecteerd | 2 sélectionnés |
| Share | Delen | Partager |
| Copy share link | Deellink kopiëren | Copier le lien de partage |
| Search | Zoeken | Rechercher |
| Settings | Instellingen | Paramètres |
| Documentation | Documentatie | Documentation |
| My account | Mijn account | Mon compte |
| Sign out | Afmelden | Se déconnecter |
| Appearance | Weergave | Apparence |
| Language | Taal | Langue |
| About | Over | À propos |
| Assistant | Assistent | Assistant |
| Ask a question or ask for a change | Stel een vraag of vraag een wijziging | Pose une question ou demande un changement |
| Enter to send, Shift+Enter for a new line | Enter om te sturen, Shift+Enter voor een nieuwe regel | Entrée pour envoyer, Maj+Entrée pour une nouvelle ligne |
| Nothing here yet. | Nog leeg. | Rien ici pour l'instant. |

## 11. Before you hand over an app screen

On top of the checklist in DESIGN_RULES.md:

- [ ] The shell map is in the app's design notes, every slot filled or explained
- [ ] The shell is the template's markup with the classes of `app.css`, not the app's own shell restyled
- [ ] `audit-shell.mjs` says PASS in light and dark; screenshots at 1440 x 900 handed over beside `docs/reference/`
- [ ] Sidebar in the order brand, create, sections (with Projects), pinned, recent, foot; nav items only; collapses to a rail and to a sheet
- [ ] No frame around the view's content, no second title bar in the view
- [ ] An app with AI shows the Assistant rail at the far right, also before the assistant works
- [ ] Top bar: title (+ subtitle), then share, language, theme, avatar, in that order
- [ ] One primary action per view; the create action and the send button are not blue buttons
- [ ] Every panel closes from its header and reopens from its rail
- [ ] Destructive actions: Undo toast for one item, dialog for many or permanent
- [ ] Status says it in a word, not only a colour
- [ ] Colours the app had already determined are unchanged, and written down in its README
- [ ] Empty states say what to do next
- [ ] Labels fit in NL and FR as well as EN
- [ ] Status bar present, ending with the signature snippet (mark, words, link; never typed text) bottom right; hideable only in desktop apps (View > Status Bar)
- [ ] Settings and About exist, and About ends with the signature

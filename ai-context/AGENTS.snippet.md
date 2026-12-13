## Design

This project follows the "Designed by CoachSteff" design language. Before writing or changing any UI, read
[DESIGN_RULES.md](DESIGN_RULES.md) and follow it exactly; for an app screen also read [APP_FRAMEWORK.md](APP_FRAMEWORK.md), starting with its
section 0. Tokens and components come from `@coachsteff/designed-by-coachsteff` (source: https://github.com/CoachSteff/designed-by-coachsteff); never hard-code a colour, font,
radius or shadow, and never edit the design system's files inside this project. Colours this app has already determined stay exactly as
they are (rule 12).

"Exactly" means the app's shell is the template's markup with the classes of `app.css`: sidebar (brand, create action, sections with
Projects, Pinned and Recent, foot), top bar, view without a frame, panels with rails, the Assistant rail, and the status bar ending with
the signature snippet. Taking over the tokens in the app's own layout is not enough. Done means `scripts/audit-shell.mjs` from the package
says PASS in light and dark, and screenshots at 1440 x 900 sit beside the template's in `docs/reference/`.

# AGENTS.md

Pointers only. Rules live in LeftBrain `_RULES.md`; substance lives in this repository's own documents.

- What this repository is and how projects use it: [README.md](README.md)
- The rules any agent follows when building CoachSteff UI: [ai-context/DESIGN_RULES.md](ai-context/DESIGN_RULES.md)
- How an app is put together (regions, patterns, standard words): [ai-context/APP_FRAMEWORK.md](ai-context/APP_FRAMEWORK.md)
- Working app templates: [templates/index.html](templates/index.html)
- Proof that an app's shell is the template's: `node scripts/audit-shell.mjs <url>`, reference shots in [docs/reference/](docs/reference/)
- The master tokens: [tokens/variables.css](tokens/variables.css)
- Before committing a token or component change: `npm run check`
- Every change is a backlog item first and ships in a release: [BACKLOG.md](BACKLOG.md), [CHANGELOG.md](CHANGELOG.md), [RELEASING.md](RELEASING.md)

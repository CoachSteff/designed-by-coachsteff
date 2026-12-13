# Releasing

Every change to the design system travels the same road: **backlog item, changelog line, version, tag, GitHub
release.** The backlog says what is planned and done, the changelog says what shipped, the tag says where.

## Version numbers

[Semantic Versioning](https://semver.org): `MAJOR.MINOR.PATCH`, tags `vMAJOR.MINOR.PATCH`. For a design system that
means:

| Bump | When | Examples |
|---|---|---|
| **Major** | a project that updates can break or look different without asking for it | a token renamed or removed, a token value changed (a colour, a radius, a font), a component prop removed or renamed, a rule that makes existing screens non-compliant |
| **Minor** | something new that nobody has to use | new tokens, components, utilities, templates or rules for new situations |
| **Patch** | nothing anyone can see changes on purpose | a bug fix that restores the documented look, docs, the check script, typos |

When in doubt between two levels, take the higher one.

## From backlog to release

1. **Every change starts as a backlog item** in [BACKLOG.md](BACKLOG.md) (`B-xxx`), with a *Done when*. Small fixes
   get an item too; it can be one line.
2. **When an item is done**, it moves to *Done* with `- Done: YYYY-MM-DD` and the commit, and its line goes under
   `## [Unreleased]` in [CHANGELOG.md](CHANGELOG.md), in the right group (Added, Changed, Deprecated, Removed, Fixed,
   Security), ending with its ID: `… (B-012)`.
3. **A release** collects everything under *Unreleased*:
   1. Pick the version from the table above, using the biggest change in the batch.
   2. Run `npm run check` (must PASS) and look at `docs/index.html` in light and dark.
   3. Rename `## [Unreleased]` to `## [x.y.z] - YYYY-MM-DD` and open a new empty *Unreleased* above it; update the
      compare links at the bottom.
   4. Set `"version"` in `package.json` to `x.y.z`, and the pinned version in the README's *Releases* section.
   5. Add `- Released: vx.y.z` to each backlog item in the batch.
   6. Commit as `release: vx.y.z`, tag and publish:

      ```bash
      git tag -a vx.y.z -m "vx.y.z"
      git push && git push origin vx.y.z
      gh release create vx.y.z --title "vx.y.z" --notes-file <(the changelog section for x.y.z)
      ```

4. **Projects pin a version**: `npm i github:CoachSteff/designed-by-coachsteff#vx.y.z`. A major release names, in its
   changelog section, what a project has to change to follow it.

Never move or delete a published tag. A wrong release is fixed by the next one.

# Task completion checklist

Run before reporting a task as done.

- [ ] The change matches the agreed requirements; no unapproved scope.
- [ ] Code is in `project/`; no framework, dependencies or business logic were added unless requested.
- [ ] Dependencies and project scaffolding were installed via official CLI or package manager with current stable versions; `package.json` was not hand-edited.
- [ ] Tests or manual checks are done for the affected area.
- [ ] Code review points from `docs/en/foundation/review-and-testing.md` are addressed.
- [ ] New features have a specification in the matching group under `docs/*/specifications/` on both languages; group `index.md` is updated if needed.
- [ ] Filled docs no longer contain "This section is empty for now" or "This page is empty for now"; the About project page and architecture agreed during the task are recorded in both languages.
- [ ] Required Skills and documentation verified against the confirmed stack and architecture; no unapproved dependency installs or environment changes.
- [ ] Architecture changes are recorded in `docs/*/architecture/` on both languages; "This section is empty for now" was replaced with actual descriptions where architecture is already agreed.
- [ ] Product decisions are recorded in `docs/*/about.md` if applicable.
- [ ] Deployment strategy changes are recorded in `docs/*/deploy/` if applicable.
- [ ] Documentation was updated in both `docs/ru/` and `docs/en/` and follows `docs/en/foundation/documentation-standard.md` if docs changed.
- [ ] Required Mermaid diagrams were added or updated in both languages when feature behavior, data schema, lifecycle states, architecture, integrations, deployment or module dependencies changed (`docs/en/foundation/diagrams.md`).
- [ ] VitePress still builds if docs or config changed: `cd docs && npm run docs:build`.
- [ ] No secrets, temporary files or generated artifacts are committed.
- [ ] Report what changed, what was verified and any open questions.

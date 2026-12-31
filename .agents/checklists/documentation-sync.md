# Documentation sync checklist

Use together with `../rules/documentation-sync.md`.

- [ ] Every created or changed doc has a counterpart in the other language.
- [ ] Both versions follow `docs/en/foundation/documentation-standard.md` (title, purpose, scope, RFC 2119 terms, one action per instruction, no filler or duplication).
- [ ] Both versions have the same structure and technical facts.
- [ ] Section links and relative links are valid in both versions.
- [ ] New pages are added to `docs/.vitepress/config.mts` in both locale nav/sidebar.
- [ ] Unchanged documents were not re-translated.
- [ ] Changed behavior, data, states or structure has matching Mermaid diagrams in both language versions.
- [ ] `cd docs && npm run docs:build` passes without dead-link errors.

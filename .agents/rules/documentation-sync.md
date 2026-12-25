# Bilingual documentation sync

Detailed rules: `docs/en/foundation/documentation.md`. Writing style: `docs/en/foundation/documentation-standard.md`.

## When to run

Any time a file in `docs/ru/` or `docs/en/` is created, changed, renamed or deleted.

## Procedure

1. Determine the changed file(s) in one language.
2. Apply the same structural and technical change to the counterpart file:
   - RU: `docs/ru/<path>`
   - EN: `docs/en/<path>`
3. If the counterpart is missing, create it.
4. Update VitePress navigation in `docs/.vitepress/config.mts` only if a new page was added or renamed.
5. Do not re-translate unchanged documents.

## Content parity

Both versions must have:

- the same sections and headings structure;
- the same entity names, commands, links, contracts and constraints;
- equivalent code blocks, tables and lists;
- links that resolve in each language.

Stylistic differences are fine; factual differences are not.

## Check

- [ ] File lists match between `docs/ru/` and `docs/en/`.
- [ ] Changed sections exist in both versions.
- [ ] Links work in both locales (RU `/...`, EN `/en/...`).
- [ ] No invented details were added during translation.

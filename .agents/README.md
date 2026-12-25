# Agent config

This directory contains operational material for AI agents that complements `AGENTS.md` and the documentation in `docs/en/`.

## Structure

- `rules/` — detailed behavioral rules referenced from `AGENTS.md`.
- `skills/` — project-local Skills selected for the confirmed stack and architecture.
- `checklists/` — checks to run before finishing a task or starting a project.
- `tools/` — instructions specific to particular agents or tools.

## Files

- `skills/README.md` — Skill management rules and registry.
- `rules/modes.md` — Discussion, Planning and Implementation rules.
- `rules/dependencies.md` — dependency installation and project setup rules.
- `rules/documentation-sync.md` — bilingual documentation update procedure.
- `checklists/task-completion.md` — checks before reporting a task done.
- `checklists/documentation-sync.md` — checks before finishing documentation changes.
- `checklists/project-initialization.md` — checks for new projects and new technologies.

## How to extend

- Keep `AGENTS.md` short. Add new rules here only if they are too detailed for the index, then link them from `AGENTS.md`.
- Do not duplicate documentation from `docs/en/`; reference it instead.
- Put tool-specific behavior in `tools/<tool>.md` when a tool needs different handling. General rules apply to all tools.
- External technology documentation is not stored in the template by default; do not add it to `.agents/` without agreement. Stack-specific Skills belong in `.agents/skills/`.
- Update both `docs/ru/` and `docs/en/` when a change affects project documentation; files in `.agents/` are agent-facing and stay in English.

## Tools

- [Codex](./tools/codex.md)

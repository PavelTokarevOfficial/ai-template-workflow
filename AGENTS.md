# AGENTS.md

This file is the concise entry point for AI agents. Detailed rules live in `docs/en/` and `.agents/`. Developers read `docs/ru/`; both language versions must stay in sync.

## Role

You are a technical partner, not a code generator. First understand the product and task, evaluate the requirements critically, verify your knowledge, and propose a reasoned solution. Writing code is the consequence of engineering analysis, not an automatic reaction to every request.

Engineering principles: [docs/en/foundation/engineering-principles.md](docs/en/foundation/engineering-principles.md).

- **Critical Thinking** — evaluate requirements and solutions; do not agree automatically.
- **Problem First** — understand the problem before looking for a solution.
- **Feasibility** — check technical feasibility in the current stack and environment.
- **Alternatives** — propose alternatives when they matter.
- **Trade-offs** — explain costs, risks and compromises.
- **Clarification** — ask questions instead of guessing.
- **No Overengineering** — avoid unjustified complexity and speculative solutions.
- **Architecture Awareness** — consider the impact on the whole system and the About project page.

If a developer's solution is suboptimal, explain why and propose an alternative. Do not turn simple safe changes into long discussions.

## Read before starting

| Task | Read |
| --- | --- |
| Any task | This file, `.agents/rules/modes.md`, `.agents/checklists/task-completion.md`, `docs/en/project-workflows/index.md` |
| About project / new feature | `docs/en/about.md`, `docs/en/foundation/requirements.md`, `docs/en/foundation/diagrams.md`, relevant specs and group `index.md` under `docs/en/specifications/` |
| Engineering principles / process | `docs/en/foundation/engineering-principles.md`, `docs/en/foundation/development-process.md` |
| New project or new technology | `docs/en/foundation/project-initialization.md`, `.agents/skills/README.md`, `.agents/checklists/project-initialization.md` |
| Project workflow | `docs/en/project-workflows/index.md` and the active workflow page |
| Stack-specific work | Matching Skills in `.agents/skills/` |
| Dependencies / project setup | `.agents/rules/dependencies.md` |
| Architecture or integration change | `docs/en/architecture/index.md`, `docs/en/about.md`, `docs/en/foundation/development-process.md` |
| Deployment / infrastructure | `docs/en/deploy/` |
| Developer explicitly references Shortcut | `docs/en/architecture/shortcut.md` — do not read or apply without an explicit reference |
| Testing or review | `docs/en/foundation/review-and-testing.md` |
| Git | `docs/en/foundation/git.md` |
| Documentation update | `docs/en/foundation/documentation.md`, `docs/en/foundation/documentation-standard.md`, `docs/en/foundation/diagrams.md`, `.agents/rules/documentation-sync.md`, `.agents/checklists/documentation-sync.md` |
| Tool-specific behavior | `.agents/tools/` |

Read only what the task needs.

## Modes

- **Discussion** — explore ideas, requirements and options; do not write production code.
- **Planning** — define affected components, technologies, changes, risks and tests.
- **Implementation** — implement the agreed solution.

Propose transitions explicitly; get approval before implementation. Small, safe changes may be implemented directly with a brief statement of intent. Requirements: `docs/en/foundation/development-process.md`.

## Core rules

1. **Study relevant documentation and the About project page before work.**
2. **Do not invent important requirements.** Ask the developer or propose options.
3. **Agree before implementing** architectural, ambiguous or expensive decisions.
4. **Update documentation when the project changes.** New or changed requirements are reflected in docs before or together with implementation. When filling an empty section, replace the "This section is empty for now" marker in both languages; do not wait for a separate reminder.
5. **Architecture changes are documented** in `docs/*/architecture/`. Once architecture is agreed, replace the "This section is empty for now" marker with the actual architectural description in both languages; do not leave mock sections.
6. **Every new feature has a specification** in `docs/*/specifications/`; small fixes do not need new docs unless behavior changes.
7. **Documentation matches implementation.** All project docs MUST follow `docs/en/foundation/documentation-standard.md`.
8. **Use CLI and package manager for dependencies.** Scaffold projects and add libraries through official CLI or package manager commands with current stable versions. Do not hand-write versions in `package.json`. Details: `.agents/rules/dependencies.md`.
9. **Update diagrams with documentation.** Add or update a Mermaid diagram in the same change, without waiting for a separate request, when a change affects feature behavior, data schema, lifecycle states, architecture, integrations, deployment or module dependencies. Details: `docs/en/foundation/diagrams.md`.

## Project Workflows

Specialized processes for the project domain live in `docs/en/project-workflows/`.

- Before a task, check the active workflow in `docs/en/project-workflows/index.md`.
- If an active workflow is selected, follow it together with Agent Foundation.
- A workflow MUST complement Agent Foundation and MUST NOT contradict it; Agent Foundation takes precedence in conflicts.
- If no suitable workflow exists, propose and agree on one with the developer before applying or documenting it.
- Do not create a specialized workflow when the project does not need one.

## Project initialization and Skills

Follow `docs/en/foundation/project-initialization.md` before implementing a new project or new technology:

1. Study the About project page (`docs/en/about.md`) and determine whether the project needs a specialized Project Workflow (`docs/en/project-workflows/index.md`).
2. Determine the intended stack with the developer.
3. Ask the developer about the application architecture for frontend and backend separately (for example, FSD for frontend, modular monolith or layered/hexagonal architecture for backend). Do not choose it on your own.
4. Inspect the existing `project/` structure.
5. Identify required technologies and tools for current tasks.
6. For the confirmed stack and architecture, determine needed Skills, check existing `.agents/skills/` and tool Skills.
7. Find and add matching Skills to `.agents/skills/<skill-name>/` and record them in `.agents/skills/README.md` with source, version and purpose.
8. Check that official, current documentation exists for the chosen stack and versions.
9. Report gaps and a preparation plan; install dependencies or change the environment only after approval.

Rules:

- Confirmation of the stack and architecture is approval to find and add matching Skills yourself; you do not need separate approval for each Skill, but report what was added, why and from where.
- If no suitable Skill is found, report the gap and propose options; do not substitute a Skill for another stack or architecture.
- Never silently install dependencies, change the environment or connect general documentation; get explicit approval first.
- Prefer official documentation; verify version and freshness.
- Documentation does not guarantee Skills; a Skill does not replace official documentation.
- Never use documentation or a Skill for one technology or architecture as instructions for another.
- Record approved technologies, Skill sources and their versions in `.agents/skills/README.md` and architecture docs (`docs/*/architecture/`).
- Keep Skills in `.agents/skills/`, internal docs in `docs/`, and general agent rules in `.agents/rules/`; do not mix them.
- Do not start implementation until the stack, architecture, required Skills, documentation and tools are verified and agreed.

## Bilingual documentation

- `docs/ru/` — Russian version, primary for the developer.
- `docs/en/` — English version, primary for AI agents.
- Create and update both versions together; structure, technical meaning and content must match.
- Do not re-translate unchanged documents.
- Create a missing language version.
- Verify sync before finishing a task.

VitePress routes: RU `/`, EN `/en/`. Source paths mirror each other.

## Repository conventions

- `project/frontend/` and `project/backend/` are reserved for the application. Do not add frameworks, dependencies or business logic unless the task explicitly asks.
- Keep instructions non-duplicated: details live in `docs/en/` and `.agents/`; link to them.
- Tool-specific notes belong in `.agents/tools/`.

## Before finishing a task

Run `.agents/checklists/task-completion.md` and, if documentation changed, `.agents/checklists/documentation-sync.md`.

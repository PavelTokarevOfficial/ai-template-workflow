# Working with documentation

Documentation is part of the task outcome, not a separate "later" activity. It must stay up to date with the implementation.

All documentation MUST follow the [Documentation Writing Standard](./documentation-standard).

## Documentation structure

| Section | What it describes |
| --- | --- |
| [Agent Foundation](../foundation/) | Universal development process and AI agent collaboration rules |
| [Project Workflows](../project-workflows/) | Specialized processes for the project domain or type |
| [Architecture](../architecture/) | Technical structure of the application |
| [Specifications](../specifications/) | Behavior of specific features |
| [Deployment](../deploy/) | Deployment strategy: environments, builds, releases and rollback |
| [About project](../about) | What the project is, problem, audience, constraints and decisions |

## When to update documentation

- New functionality — add or update a specification.
- Behavior change — update the existing specification.
- Architecture change — update the Architecture section.
- Deployment strategy change — update the Deployment section.
- Product decision — record it on the [About project](../about) page.
- Universal process change — update Agent Foundation.
- Specialized project process change — update Project Workflows.

Small internal changes that do not affect behavior or architecture do not require new documentation.

## Diagrams

Diagrams MUST use Mermaid. The agent MUST add or update a diagram together with a matching change without waiting for a separate developer request. Triggers, rules and examples: [Diagrams](./diagrams).

## Bilingual documentation

All documentation exists in two languages:

- `docs/ru/` — Russian version, primary for the developer;
- `docs/en/` — English version, primary for AI agents.

Rules:

1. When creating a document, create both versions.
2. When changing a document, update both versions.
3. Content and technical details must match.
4. Do not re-translate documents that were not changed.
5. If one version is missing, the agent creates it.
6. Before finishing a task, the agent checks that both versions are in sync.

Language differences in style are acceptable, but not in facts: the same entity names, links, commands, contracts and constraints.

## How to check synchronization

- Compare the file list in `docs/ru/` and `docs/en/`.
- Compare section headings and document structure.
- Make sure links point to existing pages in both versions.
- Verify that changed technical details are reflected in both languages.

The agent checklist is in `.agents/checklists/documentation-sync.md`.

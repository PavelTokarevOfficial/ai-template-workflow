# Architecture

## Current repository structure

```text
/
├── docs/          # documentation (VitePress + Mermaid, ru/en)
├── .agents/       # AI agent instructions, checklists, Skills and rules
├── project/       # future application code
│   ├── frontend/
│   └── backend/
├── AGENTS.md      # main index of AI agent rules
├── README.md
└── .gitignore
```

- `docs/` — internal project documentation and working rules.
- `.agents/` — detailed instructions, checklists, tool-specific rules and Skills in `.agents/skills/`.
- `project/frontend/` — place for the client application.
- `project/backend/` — place for the server application.
- Root files — entry point for the developer and AI agents.

`project/` is reserved for the application only. Technologies, module structure and run instructions are defined when the project starts.

## Shortcut

[Shortcut](./shortcut) is a developer hint for the preferred stack. It is not an AI agent instruction and is used only by explicit developer reference.

## Application architecture

This section is empty for now.

# Skills

Project-local AI Skills selected for the project's stack and architecture.

## Structure

```text
.agents/skills/
├── README.md
└── <skill-name>/
    ├── SKILL.md
    └── ...
```

## How skills are added

1. The developer confirms the technology stack and the application architecture for frontend and backend (for example, Feature-Sliced Design for frontend and a modular monolith for backend).
2. The agent determines which Skills are needed for the confirmed stack and architecture.
3. The agent checks whether matching Skills already exist in `.agents/skills/` or the current tool.
4. The agent finds suitable Skills and adds them to `.agents/skills/<skill-name>/`.
5. The agent records every added Skill in the registry below and reports what was added, why, and from which source.
6. If no suitable Skill is found, the agent reports the gap and proposes options (proceed without it, use an alternative, or create a project-local Skill). It must not substitute a Skill for another stack or architecture.

Confirmation of the stack and architecture is the approval to find and add matching Skills. Downloading general documentation, installing dependencies and changing the environment still require separate approval.

## Rules

- Match Skills to the confirmed technologies, versions and architecture; never reuse a Vue Skill for React or an FSD Skill for another frontend architecture.
- Prefer official or trusted sources. Verify the Skill contents and license before adding.
- Do not download everything: only Skills needed for the current stack and tasks.
- Do not mix Skills with internal project documentation (`docs/`) or general agent rules (`../rules/`).
- Keep this registry current when a Skill is added, updated or removed.

## Registry

| Skill | Stack / architecture | Purpose | Source | Version / commit | Added |
| --- | --- | --- | --- | --- | --- |

> The list is empty for now.

# Project initialization

This process is used when starting a new project from the template and when adding a new technology or domain to an existing project.

The template is universal and not tied to a specific stack. The agent must not assume that all required instructions and Skills are already in the repository. Documentation or a Skill for one technology or architecture does not mean it applies to another (for example, Vue/FSD documentation or a Skill is not an instruction for React or another architecture).

## Agent procedure

1. **Study the About project page.** Read `docs/en/about.md` and capture what the project is, what problem it solves, who it is for and what constraints it has. If the page is empty, clarify these points with the developer during discussion.
2. **Determine the project workflow need.** Check `docs/en/project-workflows/index.md`. If the project domain needs a specialized process, follow the rules of that section to propose, agree and document it. If no specialized process is needed, record explicitly that the project runs on Agent Foundation only.
3. **Determine the stack and application architecture.** Agree with the developer on languages, frameworks, databases and infrastructure. Clarify frontend and backend architecture separately:
   - frontend: for example, Feature-Sliced Design, feature-based, modular architecture, layers and module boundaries;
   - backend: for example, modular monolith, layered/clean/hexagonal architecture, microservices, domain boundaries.
   
   Do not choose the stack or architecture on your own without discussion.
4. **Check the existing project structure.** Inspect `project/`, configuration, dependencies and existing decisions in `docs/en/architecture/`.
5. **Identify required technologies and tools.** List what is actually needed for current tasks, without "for the future" placeholders.
6. **Determine Skills for the stack and architecture.** For the confirmed technologies and architecture, identify which Skills are needed and check whether matching ones exist in `.agents/skills/` and in the current tool.
7. **Find and add Skills.** Find suitable Skills and add them to `.agents/skills/<skill-name>/` yourself. Record the source, version and purpose in `.agents/skills/README.md`.
8. **Check availability of current documentation.** Verify whether official and current documentation exists for the chosen stack and versions. Do not use documentation for another technology or an outdated version.
9. **Identify gaps.** List missing Skills, documentation and tools, plus an environment preparation plan.

The agent does not start implementation until the stack, architecture, required Skills, documentation and tools are verified and agreed.

## Finding and adding Skills

- Confirmation of the stack and architecture is approval to find and add matching Skills; separate approval per Skill is not required.
- The agent selects Skills strictly for the confirmed stack, versions and architecture. A Skill for another framework or architecture must not be used.
- Prefer official and trusted sources. Before adding, verify the Skill contents and license.
- Added Skills live in `.agents/skills/<skill-name>/` and are recorded in the `.agents/skills/README.md` registry.
- After adding, the agent reports which Skills were added, why, from where and which version.
- If no suitable Skill is found, report it and propose options: proceed without it, use an alternative, or create a local Skill. Substituting a Skill for another stack or architecture is forbidden.
- Do not download Skills "just in case" and do not mix them with internal documentation (`docs/`) or general agent rules (`.agents/rules/`).

## Architecture request example

The developer says: "Frontend in Vue with FSD, backend in NestJS as a modular monolith, everything in Docker". The agent must:

- record the stack and architecture and ask clarifying questions if needed;
- find Skills for Vue + FSD, NestJS + modular architecture and Docker;
- add matching Skills to `.agents/skills/` and record sources and versions in the registry;
- report what was added and from where;
- verify current official documentation for the chosen versions;
- prepare a gap report and an environment preparation plan;
- install dependencies and change the environment only after approval;
- not start implementation until verification and approval are complete.

## Stack matching example

For example, the developer wants to use React, but the project only has Vue documentation or a Vue Skill. The agent must:

- detect the mismatch and not use Vue material as instructions for React;
- report that suitable React documentation and Skills are missing;
- check available Skills and official React documentation;
- propose adding specific Skills and documentation sources, explaining why they are needed;
- wait for approval before installing dependencies or changing the environment.

## Gap report format after Skills selection

```md
## Stack and architecture
- Frontend: ...
- Backend: ...
- Infrastructure: ...

## Added Skills
| Skill | Purpose | Source | Version / commit |
| --- | --- | --- | --- |

## What is already available
- Documentation: ...
- Tools: ...

## What is missing
| Area | What is needed | Why | Proposed action |
| --- | --- | --- | --- |

## Environment preparation plan
1. ...

## Approval required
- Connecting documentation: ...
- Dependency installation: ...
- Configuration changes: ...
```

## Filling the About project page

During project initialization, the agent clarifies with the developer and fills `docs/en/about.md` and `docs/ru/about.md`:

- what the project is and what problem it solves;
- who the product is for and in what context it is used;
- goals and success criteria;
- key capabilities, constraints and what is deliberately out of scope;
- product decisions, their reasons and consequences.

The agent replaces the "This page is empty for now" marker with actual content in both language versions. Template stubs must not remain.

## Recording architecture in documentation

After the stack and architecture are agreed, the agent updates `docs/en/architecture/index.md` and `docs/ru/architecture/index.md`:

- replaces the "Application architecture / This section is empty for now" block with the actual description (without waiting for a separate reminder);
- records project structure, frontend, backend, services and responsibilities, component interaction, integrations and infrastructure;
- states chosen technologies, versions, conventions and module boundaries;
- removes "This section is empty for now" markers from filled documentation sections so no template stubs remain;
- fills the About project page from agreed developer answers and removes the "This page is empty for now" marker in both language versions;
- keeps both language versions in sync.

## Rules for documentation and tools

- Use official documentation and verify its version and freshness.
- Do not download documentation or install dependencies/tools without need and explicit approval.
- Do not treat documentation as a replacement for a Skill or vice versa.
- If a required source is unavailable, report it to the developer.
- Do not mix external material with internal project documentation (`docs/`) and agent instructions (`.agents/`); Skills live only in `.agents/skills/` and are recorded in the registry.
- Record stack, architecture and connected Skills decisions in `docs/en/architecture/` and `docs/ru/architecture/`.

## Initialization completion criteria

- The need for a Project Workflow is determined and agreed.
- The About project page is studied and key gaps in it are agreed.
- Frontend and backend stack and architecture are agreed.
- Required Skills are found and added to `.agents/skills/` (or their absence is explicitly recorded and a plan is agreed).
- Required documentation is verified and missing sources are approved.
- The environment preparation plan is approved and required installations are performed with developer approval.
- Decisions are recorded in `docs/en/architecture/` and `docs/ru/architecture/`.

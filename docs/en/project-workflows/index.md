# Project Workflows

A Project Workflow is a specialized working process for a specific domain or project type. Project Workflows complement [Agent Foundation](../foundation/) and do not replace it.

## Purpose

This section stores only processes agreed for the current project. The project template MUST NOT include preset industry workflows.

## Scope

- A specialized workflow applies when the general stages in Agent Foundation are not enough for the project domain, for example Game Development, E-commerce, mobile app development or content production.
- A specialized workflow MUST be used together with Agent Foundation.
- If the project does not need a specialized workflow, the project runs on Agent Foundation only.

## Active workflow

Active workflow: not selected.

## Workflow registry

| Workflow | Status | Purpose |
| --- | --- | --- |
| — | — | No workflows created |

## Choosing a workflow

1. Read this page before a task.
2. If an active workflow is selected, open its `index.md` and follow its stages, artifacts and transition criteria together with Agent Foundation.
3. If no active workflow is selected, determine the project type, domain, scale, expected outcomes and constraints from `docs/en/about.md` and developer answers.
4. Check the available workflows in this section.
5. If a suitable workflow exists, propose it to the developer and make it active after approval.
6. If no suitable workflow exists, determine whether the project needs a specialized workflow.
7. If a workflow is needed, create it following the Creating a workflow section and agree on it with the developer.
8. If a workflow is not needed, record explicitly that the project runs on Agent Foundation only.

## Creating a workflow

1. Research the professional practices of the project domain and use verifiable sources.
2. Adapt stages, artifacts, roles and transition criteria to the project scale and goal.
3. Reference Agent Foundation rules instead of duplicating them.
4. Discuss the proposed workflow with the developer before creating documents.
5. Create `docs/en/project-workflows/<slug>/index.md` and `docs/ru/project-workflows/<slug>/index.md` using the template below.
6. Add the workflow to the registry, make it active and add it to the VitePress navigation for both languages.

## Rules

- A workflow MUST complement Agent Foundation and MUST NOT contradict it. Agent Foundation takes precedence in conflicts.
- A workflow MUST NOT duplicate Agent Foundation rules.
- The agent MUST NOT apply a new workflow before developer approval.
- Statuses: `Draft` — proposed or under discussion; `Approved` — agreed and allowed to be active; `Archived` — no longer used.
- Only an `Approved` workflow MAY be active.
- The agent MUST NOT create preset or fictitious workflows.

## Workflow template

```md
# Workflow title

Status: Draft

## Purpose
...

## Scope
...

## Stages

| Stage | Goal | Outcome | Transition criteria |
| --- | --- | --- | --- |

## Artifacts
...

## Checklists and gates
...

## Relation to Agent Foundation
...

## Scaling
...

## Sources and assumptions
...
```

## Dependencies and constraints

- Agent Foundation: [Agent Foundation](../foundation/)
- Project initialization: [Project initialization](../foundation/project-initialization)
- Documentation rules: [Working with documentation](../foundation/documentation)
- This section does not replace Agent Foundation; general rules are taken from it.

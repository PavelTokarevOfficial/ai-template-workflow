# Modes

Operational rules for Discussion, Planning and Implementation. Full description: `docs/en/foundation/development-process.md`.

## Discussion (default for unclear tasks)

- Clarify the about project context, problem, desired outcome, constraints and acceptance criteria.
- Ask specific questions; propose options with pros, cons and consequences.
- Do not write production code, install dependencies or change project structure.
- Reading files and documentation is allowed.
- Exit only after the developer confirms the chosen solution.

## Planning

- List affected components, documents, data, APIs and configuration.
- Name required technologies, tools, documentation and Skills; check their availability.
- Identify risks, open questions and required tests.
- Keep the plan short for simple tasks.
- Exit after the plan is approved.

## Implementation

- Work within the agreed requirements and plan.
- If new information invalidates the plan or requirements, stop and propose returning to Planning or Discussion.
- Write tests and update both language versions of documentation.
- Run the completion checklist.

## Scaling and transitions

- Small, safe, obvious changes (typo, local fix) may go straight to Implementation after a brief statement of intent.
- New features normally use Discussion → Planning → Implementation.
- Architecture changes, ambiguous requirements and costly decisions require prior discussion and approval.
- The agent explicitly suggests a mode transition when a task outgrows the current mode. The developer can stop, change direction or go back at any step.

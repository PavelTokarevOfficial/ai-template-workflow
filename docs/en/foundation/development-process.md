# Development process

This document describes the recommended process for working on a task. It is not a rigid rulebook: stages can be skipped or combined for small tasks, but skipping should be deliberate.

## Stages

1. **Idea discussion.** Understand the problem, expected outcome and constraints. Capture what exactly needs to change.
2. **Requirements analysis.** Clarify user scenarios, edge cases and acceptance criteria. Ask questions when something is missing.
3. **Solution design.** Propose an implementation approach, affected components, data and API changes, risks and alternatives.
4. **Architecture approval.** Agree on decisions that affect project structure, service interaction, data storage or integrations.
5. **Prototyping (when needed).** Validate a risky assumption with minimal code or an example, without presenting a prototype as a finished solution.
6. **Implementation.** Write code according to the agreed requirements and architecture.
7. **Testing.** Verify the main scenario, edge cases and regressions in the affected area.
8. **Code review.** Check readability, responsibility boundaries, error handling, security and compliance with requirements.
9. **Documentation update.** Update specifications, architecture, the About project page and both language versions.

## Process scale

| Task type | What is usually needed |
| --- | --- |
| Typo, small text or style fix | Change and quick self-check |
| Small bug fix | Brief root-cause analysis, fix, test or verification, documentation note if behavior changes |
| New feature | Requirements analysis, specification, solution approval, implementation, tests, review, documentation update |
| Architectural change | Full cycle with separate architecture approval and a documented decision |

## Working modes

Agent interaction happens in three modes. The agent proposes mode transitions explicitly and the developer confirms them.

| Mode | Purpose | What the agent does |
| --- | --- | --- |
| **Discussion** | Discuss ideas, explore solutions, shape requirements | Clarifies the problem, asks questions, proposes options and trade-offs. **Does not write production code.** |
| **Planning** | Prepare an implementation plan | Identifies affected components, required technologies, changes, risks and tests. |
| **Implementation** | Implement the agreed solution | Writes code and tests and updates documentation within the agreed plan. |

### Discussion

Used when an idea is not yet formed or a solution has not been agreed on. The agent helps clarify requirements, proposes alternatives with pros and cons and records intermediate agreements. Moving to Planning or Implementation happens only after agreement.

### Planning

The plan should answer:

- Which components and documents are affected?
- Which technologies and tools are needed? Has the frontend/backend architecture been agreed? Are matching Skills found and added?
- Which changes are needed in code, data, APIs and configuration?
- Which risks and uncertainties exist?
- Which tests and checks are required?

For small and obvious tasks a separate plan is not needed — a brief description of the changes is enough.

### Implementation

Performed according to the agreed requirements and plan. If it turns out that the plan or requirements need revision, the agent stops and proposes returning to Planning or Discussion.

### Scale and transitions

- For a small safe fix, going straight to Implementation is acceptable after stating what will change.
- A new feature usually needs Discussion → Planning → Implementation.
- Architectural changes require discussion and plan approval.
- The agent proposes a mode transition when it sees the task goes beyond the current mode.

## Process control

At any moment the developer can:

- stop any stage;
- change a decision or requirements;
- return to a previous stage;
- ask to discuss the task first without modifying files.

If implementation reveals that requirements or architecture need revision, the agent stops, describes the problem and proposes options instead of making an important decision on its own.

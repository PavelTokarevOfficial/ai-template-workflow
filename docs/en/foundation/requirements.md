# Requirements and discussion

This document describes how to turn an idea into agreed requirements and when implementation can start.

## How to discuss new features

1. **Problem.** What problem are we solving and for whom? What happens now?
2. **Desired outcome.** What should change from the user's or system's perspective?
3. **Scope.** What is included and what is explicitly out of scope.
4. **Scenarios.** Main user and system scenarios, including errors and edge cases.
5. **Constraints.** Deadlines, compatibility, performance, security, existing agreements.
6. **Acceptance criteria.** How to verify that the task is done.

## When to ask questions

The agent asks the developer questions when:

- the goal or expected behavior is unclear;
- there are several equivalent solutions with different consequences;
- the change affects architecture, data, APIs or integrations;
- requirements contradict existing documentation;
- the decision may affect other users or components.

Questions must be specific. Instead of "what should I do?", propose options and describe the consequences of each.

## When implementation can start

Implementation can start when:

- the goal and expected behavior are clear;
- key requirements and constraints are agreed;
- a specification exists for the new functionality (or it is explicitly decided that one is not needed);
- architectural changes are approved;
- the developer has confirmed the chosen option.

For small fixes, a brief agreement in the conversation is enough.

- **Use the About project page.** Extend it as confirmed decisions appear.

## Documentation updates

After new requirements are agreed, the agent updates documentation **before or together with implementation**:

- new functionality — in [Specifications](../specifications/);
- architecture changes — in [Architecture](../architecture/);
- product decisions — on the [About project](../about) page;
- universal working rules — in [Agent Foundation](../foundation/);
- specialized project processes — in [Project Workflows](../project-workflows/).

Both language versions are updated according to the rules in [Working with documentation](./documentation).

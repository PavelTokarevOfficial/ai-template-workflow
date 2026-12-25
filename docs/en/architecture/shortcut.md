# Shortcut: preferred stack

> A hint for the developer. Not an instruction for the AI agent.

## Purpose

This document records the preferred stack for a new web application.

## Scope

- The AI agent MUST NOT read or apply this document on its own without an explicit developer reference.
- This document applies to web applications only.
- If the project is not a web application, the stack from this document does not apply.
- The stack is a default preference and is agreed for the specific task.

## Stack

### Frontend

- Vue 3 or Nuxt.
- Tailwind CSS.
- shadcn-vue — component library for Tailwind CSS.
- Prettier — code formatting.
- ESLint — code linting.
- Vue Router — for Vue applications without Nuxt; Nuxt uses file-based routing.
- Feature-Sliced Design (FSD) — frontend architecture.
- Steiger — the official FSD linter; runs as a separate command, for example `npx steiger ./src`.
- Icons: `@lucide/vue`.
- `@vueuse/core` — composables.
- Pinia — state management.

### Skills

The template contains no Skills for this stack. The agent finds and adds Skills for Vue, Nuxt and FSD to `.agents/skills/` on developer request after the stack and architecture are agreed.

### Backend

Empty (not selected).

## Actions when Shortcut is referenced

If the developer explicitly references this document:

1. Ask how to deploy the application and how to configure it.
2. Clarify whether the listed stack applies to the current task.
3. If the developer asked to add Skills, find and add Skills for Vue, Nuxt and FSD following `.agents/skills/README.md`.
4. Record the agreed stack and deployment in `docs/*/about.md`, `docs/*/architecture/` and `docs/*/deploy/`.
5. Continue according to the standard development process.

## Dependencies and constraints

- Development process: [Agent Foundation](../foundation/).
- Deployment strategy: [Deployment](../deploy/).
- This document does not override the [Documentation Writing Standard](../foundation/documentation-standard).

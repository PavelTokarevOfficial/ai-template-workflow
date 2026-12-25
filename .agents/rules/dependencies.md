# Dependencies and project setup

Operational rules for installing libraries and scaffolding projects.

## When to apply

- The developer asks to add, remove or update a dependency.
- The developer asks to initialize a framework or set up a project.
- A task requires installing tooling.

A direct developer request to add a library or set up a project is approval for those installations. Do not install anything beyond the request.

## Rules

- Use the official CLI or scaffolding tool for project initialization and for adding libraries when one exists.
- Use the package manager already used by the project and its lockfile. Do not mix package managers in one project.
- Install the latest stable versions for a new project or a new dependency.
- Run scaffolding and generator CLIs through the latest version, for example `npm create vue@latest`, `pnpm create nuxt@latest` or `npx shadcn-vue@latest add <component>`.
- Add packages with the package manager, for example `pnpm add <package>` or `npm install <package>@latest`; use the development flag for dev dependencies.
- Let the CLI or package manager update `package.json` and the lockfile.
- In an existing project, keep compatibility with the current framework major and peer dependencies unless the developer asked to upgrade.
- Do not install prerelease, beta or canary versions unless the developer explicitly requested them.
- If an official CLI does not exist or does not fit the task, use the package manager command and explain the choice.

## Prohibited actions

- MUST NOT hand-write dependency entries or versions in `package.json` instead of running an install command.
- MUST NOT copy dependency versions from memory, old examples, other projects or outdated documentation.
- MUST NOT scaffold a project in the repository root; use the agreed target directory (`project/frontend/` or `project/backend/` unless agreed otherwise).
- MUST NOT use global installs when a project-local dependency is expected.

## Procedure

1. Inspect the existing project structure, package manager, lockfile and framework versions.
2. Find the current official command in the official documentation.
3. Run the CLI to scaffold the project or add the library, or run the package manager install command.
4. Confirm that `package.json` and the lockfile were updated by the tool.
5. Run available checks for the affected project (lint, type check, tests, build).
6. Report the installed package and resolved version.

## Constraints

- Existing approved stack decisions and project conventions take precedence.
- Installation approval and environment changes follow `AGENTS.md`; this rule does not expand the allowed scope.
- This rule complements `docs/en/foundation/project-initialization.md`.

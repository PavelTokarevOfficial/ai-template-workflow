# Specifications

This section describes the behavior of specific project features.

## Section structure

Specifications are grouped by product page, section or domain. Group names are short, in English, `kebab-case`, and identical for the Russian and English versions.

```text
specifications/
├── index.md
├── home/
│   ├── index.md          # overview of home page specifications
│   ├── reviews.md        # reviews on the home page
│   └── products.md       # products on the home page
└── catalog/
    ├── index.md
    └── product-list.md
```

Grouping rules:

- Group specifications by page or user scenario: `home/`, `catalog/`, `checkout/`, `auth/`.
- Group shared capabilities not tied to a page by domain: `auth/`, `billing/`, `notifications/`.
- Create a group only when its first specification appears; do not create empty groups or placeholders.
- Recommended nesting depth is at most two levels: `<group>/<feature>.md`.
- `index.md` inside a group describes the group scope and links to its specifications.
- Keep links to groups up to date in the root `index.md`.
- File names are `kebab-case` and identical in `docs/ru/` and `docs/en/`.

VitePress automatically builds routes for nested files: `docs/ru/specifications/home/reviews.md` is available at `/specifications/home/reviews`, and the English version at `/en/specifications/home/reviews`. When adding or renaming pages, update navigation in `docs/.vitepress/config.mts` for both locales.

## Specification statuses

- **Draft** — the requirement is under discussion or not approved yet.
- **Approved** — the requirement is agreed, implementation can start.
- **Implemented** — the feature is implemented and matches the specification.
- **Changed** — the specification is being updated for a revised requirement.

The status is stated at the top of the document.

## Specification template

```md
# Feature name

Status: Draft

## Problem and goal

What problem the feature solves and why it is needed.

## Requirements

Functional and non-functional requirements.

## User scenarios

- Main scenario.
- Alternative scenarios.
- Errors and edge cases.

## Business logic

Rules, constraints and calculations.

## API contracts

Endpoints, methods, requests, responses, error codes.

## Data formats

Data models, structures, validation.

## Events and service interaction

Events, queues, calls to other services.

## Acceptance criteria

How to verify that the feature is implemented correctly.
```

Sections that do not apply to a feature are omitted.

## Rules

- A specification is created before implementing new functionality or together with agreeing on requirements.
- Approved and implemented specifications must match actual behavior.
- When behavior changes, update the existing specification instead of creating a contradicting document.
- Entity names and contracts must match in the Russian and English versions.
- When choosing between one and several specifications, the agent proposes an option and agrees it with the developer.

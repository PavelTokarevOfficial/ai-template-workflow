# Diagrams

## Purpose

Defines how to create and maintain diagrams in project documentation with Mermaid.

## Scope

Applies to all documentation pages in `docs/ru/` and `docs/en/`. Diagrams are written as `mermaid` fenced code blocks and rendered by VitePress with the `vitepress-plugin-mermaid` plugin.

## When a diagram is required

The agent MUST add or update a Mermaid diagram in the same change when the change affects any item in the table.

| Change | Mermaid type | Document |
| --- | --- | --- |
| New feature, scenario, business logic or algorithm | `flowchart` | Specification |
| Service interaction, API calls or request sequence | `sequenceDiagram` | Architecture or specification |
| Database schema, entities, relations or data model | `erDiagram` | Architecture or specification |
| Domain model, classes or interfaces | `classDiagram` | Architecture or specification |
| Statuses, lifecycle or transitions | `stateDiagram-v2` | Specification |
| Components, modules, boundaries or integrations | `flowchart` with subgraphs, `block-beta` or `sequenceDiagram` | Architecture |
| Deployment, environments or infrastructure | `flowchart` with subgraphs | Deploy |
| Module dependencies | `flowchart` | Architecture |

- A new feature specification MUST contain at least one diagram when the feature has a scenario, data model, states or interactions.
- If a matching diagram already exists, the agent MUST update it and MUST NOT create a duplicate.
- The agent MUST add or update required diagrams without waiting for a separate developer request.
- A diagram MUST NOT be added for trivial changes that do not affect behavior, structure, data or states, such as typos or wording fixes.

## Optional diagram types

| What to show | Mermaid type | Where to place |
| --- | --- | --- |
| Branching and release flow | `gitGraph` | Git rules, project workflows |
| Plans, stages, roadmap | `gantt`, `timeline` | Project workflows |
| Requirements and their relations | `requirementDiagram` | Specifications (rarely) |

## Adding a diagram

1. Add a code block with the `mermaid` language to the page.
2. Write diagram labels in the language of the page.
3. Place the diagram next to the described behavior or structure.
4. Update the diagram together with the related behavior.
5. Open the page with `npm run docs:dev` or `npm run docs:preview` and check the rendering.

## Examples

### Feature flow

```mermaid
flowchart TD
    Start([Start]) --> Input[Enter data]
    Input --> Valid{Valid?}
    Valid -- No --> Error[Show error]
    Error --> Input
    Valid -- Yes --> Save[Save result]
    Save --> Done([Done])
```

### Service interaction

```mermaid
sequenceDiagram
    actor User
    participant UI as Web UI
    participant API as HTTP API
    participant DB as Database

    User->>UI: Submit form
    UI->>API: POST /orders
    API->>DB: Insert order
    DB-->>API: Order ID
    API-->>UI: 201 Created
    UI-->>User: Confirmation
```

### Database schema

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    ORDER ||--|{ ORDER_ITEM : contains
    PRODUCT ||--o{ ORDER_ITEM : included_in

    USER {
        uuid id PK
        string email
    }
    ORDER {
        uuid id PK
        uuid user_id FK
        string status
    }
    ORDER_ITEM {
        uuid id PK
        uuid order_id FK
        uuid product_id FK
        int quantity
    }
    PRODUCT {
        uuid id PK
        string name
        decimal price
    }
```

### Statuses and transitions

```mermaid
stateDiagram-v2
    [*] --> Draft
    Draft --> Review: submit
    Review --> Published: approve
    Review --> Draft: request changes
    Published --> Archived: archive
    Archived --> [*]
```

### Component architecture

```mermaid
flowchart LR
    subgraph Client
        UI[Web UI]
    end
    subgraph Server
        API[HTTP API]
        Service[Domain service]
    end
    DB[(Database)]

    UI --> API
    API --> Service
    Service --> DB
```

## Rules

- Diagrams MUST use `mermaid` code fences. Mermaid is the only built-in diagram format in VitePress.
- Diagram labels MUST be written in the language of the page. Code identifiers, entity names, relationship labels (`erDiagram`) and commands MAY stay in English.
- Large diagrams SHOULD be simplified or split into several diagrams with subgraphs.
- A diagram MUST NOT duplicate or replace text: explain the key points in text and reference the related section.
- Mermaid renders in the browser, so a successful build does not validate diagram syntax. Check every new or changed diagram in `npm run docs:dev` or `npm run docs:preview`.

## Dependencies and constraints

- Documentation rules: [Working with documentation](./documentation)
- Writing rules: [Documentation standard](./documentation-standard)
- Rendering is configured in `docs/.vitepress/config.mts` via `vitepress-plugin-mermaid`.

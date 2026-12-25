# Documentation Writing Standard

## Purpose

This document defines mandatory style rules for the project's technical documentation.

## Scope

The rules MUST apply to all project documentation: `docs/ru/`, `docs/en/`, `AGENTS.md`, `.agents/`. External knowledge sources and generated artifacts MAY ignore this standard if they are not project documentation.

## Style

1. One instruction MUST contain one action.
2. One paragraph MUST cover one topic.
3. Sentences SHOULD be short and direct.
4. Filler, repetition and unnecessary explanations MUST be removed.
5. Wording MUST be unambiguous.
6. Procedures MUST use numbered steps.
7. Requirements and constraints SHOULD use bullet lists.
8. Tables MAY be used only when they improve readability.
9. A technical term MUST be defined when first introduced.
10. Information MUST NOT be duplicated across documents; links SHOULD be used instead.

## Normative language

Documentation MUST use RFC 2119 terminology consistently:

| Term | Meaning |
| --- | --- |
| MUST | Mandatory requirement |
| MUST NOT | Prohibited action |
| SHOULD | Recommended action |
| SHOULD NOT | Discouraged action |
| MAY | Optional action |

## Document structure

Every document MUST contain:

- a clear title;
- purpose;
- scope;
- actionable information;
- dependencies and constraints.

## Prohibited practices

- Long introductory paragraphs.
- Marketing language.
- Repeating the same information.
- Unnecessary historical context.
- Vague instructions.
- Explanations that do not help make a decision or perform an action.

## Dependencies and constraints

- These rules complement [Working with documentation](./documentation) and apply together with bilingual rules.
- Russian and English content MUST match; both versions SHOULD follow the same standard structure.
- The standard MUST NOT remove technical details necessary for correct implementation.

## Priority

Clarity > Brevity > Completeness of explanation.

Information necessary for correct implementation MUST NOT be removed.

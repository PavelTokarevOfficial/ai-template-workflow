# Project initialization checklist

Use when starting a new project or adding a new technology/domain. Details: `docs/en/workflow/project-initialization.md`.

- [ ] About project page studied in `docs/en/about.md`; gaps agreed with the developer.
- [ ] Intended technology stack agreed; nothing chosen unilaterally.
- [ ] Frontend and backend application architecture clarified and agreed separately (for example, FSD, modular monolith, layered architecture).
- [ ] Existing `project/` structure and architecture docs inspected.
- [ ] Required technologies and tools listed for current tasks only.
- [ ] Required Skills identified for the confirmed stack and architecture.
- [ ] Matching Skills found and added to `.agents/skills/<skill-name>/`; sources, versions and purpose recorded in `.agents/skills/README.md`.
- [ ] Added Skills reported to the developer (what, why, from where, version); missing Skills escalated with options instead of substituting another stack/architecture.
- [ ] Documentation for the chosen stack and versions checked for availability and freshness.
- [ ] Documentation and Skills match the chosen stack and architecture (no using Vue/FSD material for React or another architecture).
- [ ] Missing documentation, tools and sources identified; gap report prepared in the format from the workflow doc.
- [ ] Environment preparation plan agreed with the developer; no silent dependency installs, documentation downloads or environment changes.
- [ ] Decisions recorded in both `docs/ru/architecture/` and `docs/en/architecture/`.
- [ ] Do not start implementation until stack, architecture, Skills, documentation and tools are verified and approved.

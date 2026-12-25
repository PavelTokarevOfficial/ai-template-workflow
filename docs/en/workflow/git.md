# Working with Git

This document defines the baseline Git rules. The team can refine them for its own process.

## Branches

- The main branch is `main`; only verified changes go into it.
- Create a separate branch per task with a short clear name: `feature/<name>`, `fix/<name>`, `docs/<name>`.
- A branch should solve one task. Do not mix unrelated changes.

## Commits

- The commit message describes the change in the imperative mood: `add ...`, `fix ...`, `update ...`.
- One commit — one logical change.
- A commit must not contain secrets, temporary files or generated artifacts.
- If the project has a commit convention, follow it.

## Pull requests

Before creating a pull request:

1. Make sure the changes match the agreed requirements.
2. Check that tests and the build pass.
3. Describe what changed and why, and reference related tasks and decisions.
4. Check that documentation is updated in both language versions if it was affected.

## Pushing changes on developer request

The developer command "отправляй в гит" ("send to git", "отправь в гит", "push") starts the following procedure:

1. Verify that the changes belong to the current task and are ready to commit.
2. If the current branch is `main` or is not the current task branch, create a task branch from `main` (for example, `feature/<name>`). If already on the task branch, use it.
3. Commit the changes to the task branch. Do not create commits on `main`.
4. Push the task branch to the remote repository: `git push -u origin <branch>`.
5. Switch back to `main` without merging or pushing to `main`: `git switch main`.
6. Report the branch name, commit hash and remote branch to the developer. The developer creates the pull request or merge request unless explicitly asked otherwise.

Rules:

- The agent MUST NOT push commits to `main` or bypass branch protection.
- The agent MUST NOT force-push without separate approval.
- After the command, the developer stays on `main` and can update it (`git pull`) after the pull request or merge request is merged.

## What not to commit

- `node_modules` and other dependencies.
- Secrets, tokens and local environment files.
- Cache and build artifacts (see the root `.gitignore`).

## Good to remember

The agent must not rewrite Git history, force-push or delete someone else's changes without a good reason. If a task requires an unusual Git operation, agree on it with the developer first.

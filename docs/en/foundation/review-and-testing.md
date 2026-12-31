# Review and testing

This document describes how to verify changes before a task is completed.

## Testing

The minimal set of checks depends on the type of change:

- **Manual verification.** Make sure the main scenario works and related scenarios are not broken.
- **Automated tests.** Add or update tests for new logic, bug fixes and contract changes.
- **Edge cases.** Check empty values, errors, access restrictions and invalid data.
- **Regressions.** Confirm that existing behavior has not changed unexpectedly.

If automated tests are not set up in the project yet, the developer decides whether they are needed for a specific task.

## Review checklist

- The change solves the task and matches the requirements.
- The code is readable and does not contain unnecessary abstractions or duplication.
- Component responsibility boundaries are respected.
- Errors and exceptional situations are handled.
- There are no obvious security issues or leaked secrets.
- The change does not break existing scenarios.
- Tests or manual checks match the risk of the change.
- Documentation and its diagrams are updated when behavior, data, states or architecture changed.

## Review comment format

Comments are best split into:

- **Blocking** — the task cannot be completed without fixing these.
- **Suggestions** — improvements that can be discussed separately.

Review is a discussion. If the author and the reviewer disagree, the developer makes the decision.

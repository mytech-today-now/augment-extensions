# Example: Create and Refine a Task

This is a review exercise, not a script. The preview command cannot create an issue. Every angle-bracket value is a placeholder. Replace it only after checking the consuming repository's instructions and the installed CLI help. Do not paste the full example as a batch.

## Preview a draft

The text below uses synthetic feature wording and contains no project task ID:

```sh
bd create --dry-run "Add request validation coverage" \
  --type task \
  --priority 2 \
  --description "Context: The request parser needs behavior coverage. Scope: Add focused tests for valid and invalid synthetic inputs. Acceptance: The focused tests demonstrate both outcomes and leave project data unchanged."
```

Review the preview for scope, acceptance evidence, priority, and accidental private data. If the preview is correct, create the issue using the installed command and the repository's required fields. Capture the ID returned by Beads; do not invent one.

## Refine a created issue

Only after confirming the returned ID refers to this task, adjust fields and record progress using the current CLI syntax:

```sh
bd update <new-task-id> --title "Add request validation coverage"
bd update <new-task-id> --priority 2
bd comments add <new-task-id> "Next action: add the focused synthetic-input tests, then record the exact check result."
bd show <new-task-id>
```

The placeholders are deliberately incomplete, so these commands cannot be copied as working mutations until a real issue has been reviewed and its generated ID substituted. Keep acceptance evidence in the issue and report test outcomes only after running the checks.

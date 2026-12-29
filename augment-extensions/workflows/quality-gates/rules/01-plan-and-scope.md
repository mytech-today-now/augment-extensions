# Plan and Scope Required Gates

## Start from the repository contract

Before running checks:

1. Read the active request, repository-level and directory-level agent instructions, contribution and CI policy, and linked guidance that applies to the changed files.
2. Inspect the working tree and identify the task's changed files, generated outputs, and affected behavior. Preserve unrelated work.
3. Map each acceptance criterion and material risk to evidence that can establish it. Include relevant integration boundaries, security-sensitive behavior, compatibility claims, and data changes where they apply.
4. Determine which gates repository policy requires before commit or export. A check used by CI may be required even when it is not mentioned in a local README.

## Discover real commands and success criteria

Find commands in the current package scripts, build configuration, test configuration, CI workflows, and repository documentation. Confirm which working directory, runtime, flags, environment, and target scope the command expects. Use the documented command and success criteria; do not infer them from a tool's name.

If a required check has no documented command or the project does not expose it locally, record the gap and use the repository's established maintainer or exception process. Do not substitute an invented scan or command and report it as equivalent.

## Choose a proportionate scope

Run focused checks for changed behavior, then the relevant regression, integration, and broader gates required by policy. A focused result only supports the scope it exercised. A build or static inspection does not establish runtime behavior that it did not exercise.

Record each gate separately. A check may be optional for one change and required for another. Mark it NOT APPLICABLE only when both repository policy and the actual change scope support that conclusion, and state the reason.

Example record fields, not a command to run:

```text
Gate: [name]
Required and applicable: [yes or no, with policy basis]
Command and scope: [copy from repository configuration]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

# Implementation Gates and Verification

Treat approved artifacts as the change contract. Use gates to identify drift while it is still cheap to resolve.

## Gate 1: Ready to implement

Before changing code, confirm that:

- The proposal has an accepted outcome, scope, constraints, and measurable acceptance criteria.
- Each affected capability has a source specification and a reviewed delta for changed behavior.
- Required design choices are resolved and recorded.
- Tasks are ordered, actionable, and linked to required task-tracker records.
- Repository status and existing user changes are understood and protected.

If a required decision is missing, stop dependent implementation and obtain it through the project's review process.

## Gate 2: Check alignment during implementation

At each meaningful boundary, compare changed behavior and evidence with its requirement scenarios and task completion notes. Verify the behavior where it is implemented, including relevant error and boundary paths. Keep task status current through the required tracker.

When a change reveals a different contract or an expansion of scope, do not silently encode the new behavior. Update the proposal, delta, and affected tasks, then repeat the appropriate review gate.

## Gate 3: Verify acceptance

Map each acceptance criterion and scenario to a check or other direct evidence. Run focused checks first, then broader checks where their coverage adds value. Include package, user-interface, platform, or external-service checks only when they are relevant and available.

Record exact commands and outcomes. Distinguish:

- **PASS:** The named check ran and met its expected result.
- **FAIL:** The check ran and did not meet its expected result.
- **NOT RUN:** The check was not executed; state why.
- **NOT VERIFIED:** Available evidence does not prove the criterion, even if related local checks passed.

Do not turn unrun or failed checks into a completion claim. Keep unresolved criteria open, blocked, or explicitly accepted as follow-up through the repository's review process.

## Gate 4: Review completion evidence

Before closeout, compare the actual diff and final task state with the accepted proposal, all changed requirements, and the checklist. Confirm that generated inventories are current and that unrelated changes remain preserved. State environmental limits such as a real provider, device, deployment, or production path that was not exercised.

For a strict check in this repository, use the installed CLI's change validation form:

```bash
openspec validate <change-name> --type change --strict --no-interactive
```

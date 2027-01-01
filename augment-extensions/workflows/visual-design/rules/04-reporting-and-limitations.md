# Reporting and Limitations

Report what the evidence supports and keep uncertainty visible. Use the consuming project's format, finding statuses, and severity vocabulary when they exist. Do not create a new severity scale or approval decision on the project's behalf.

## Report structure

A useful report identifies:

- **Scope:** artifact, revision, goal, target platform or format, and states reviewed.
- **Evidence:** files, screenshots, rendered states, measurements, or tools actually used.
- **Verified findings:** each finding includes its location, observation and evidence, basis, impact, recommendation, and priority.
- **Assumptions:** information treated as true for the review but not verified.
- **Unresolved questions:** decisions or evidence still needed.
- **Not assessed:** relevant checks or states that were unavailable, outside scope, or not performed.
- **Outcome:** a concise disposition supported by the findings and the project's process.

Keep observations, interpretations, and recommendations distinct. If a review found no supported defect in the inspected evidence, do not generalize that result to states or criteria that were not assessed.

## Recommendations and follow-up

Keep recommendations separate from verified findings. A recommendation may be useful without establishing that the current design fails a requirement. After a change, inspect the revised artifact and update the report. Evidence from a prior revision does not establish the state of a later one.

If required evidence or authority is missing, state what would resolve the gap. Do not mark an unverified concern as passed, accepted, or compliant. Do not imply that a tool ran unless its result is available in the record.

## Static guidance boundary

This workflow supplies static guidance only. It does not render designs, run browser checks, validate accessibility automatically, inspect a consuming project's policy, or enforce requirements. A linked module does not perform those tasks. Use a suitable project-configured tool or qualified review where required, and report that evidence separately from the guidance itself.

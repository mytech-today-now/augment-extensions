# Plan and Deliver Remediation

## Turn an authorized decision into bounded work

Confirm the record has a disposition authorized by the consuming project's process. Link it to the project's issue, design decision, content source, component or token contract, test plan, and release work as applicable. Identify the implementation and review owners from local evidence. If ownership is unclear, document the gap and route it instead of assigning it by assumption.

Plan the work in this order:

1. Translate the authorized decision into an observable behavior and affected scope.
2. Identify owners, evidence, dependencies, and compatibility requirements from local sources.
3. Choose a staged change and recovery approach proportionate to the risk.
4. Coordinate review, implementation, communication, and verification through local processes.
5. Update linked records and report what remains unknown.

Describe the intended outcome in observable terms: which journey or state should change, which approved behavior should remain, what evidence will demonstrate the result, and which related consumers are in scope. Keep recommendations separate from accepted design decisions. Do not use a debt finding as permission for an unrelated redesign, mass rewrite, or change to approved behavior.

## Plan for compatibility and migration

For a shared token, component, pattern, or content rule, identify known consumers and compatibility expectations. Follow local versioning and deprecation policy. Break a broad migration into reviewable steps when that reduces risk. Note the transition state users may encounter, the source of truth during migration, and how incomplete consumers will be detected through the project's existing process.

Coordinate design, product, accessibility, content, and implementation decisions with the owners named by local policy. State which work can proceed independently and which is blocked on a decision. Communicate scope, timing, and changed expectations through the consuming project's normal channels. This guidance does not authorize sending messages or changing a source of truth on behalf of an owner.

## Consider recovery and rollback

Plan rollback, recovery, or a staged release when a change could disrupt a journey, shared consumer, saved user state, platform behavior, or release compatibility. Identify the signal that would trigger recovery, the responsible local route, and any limitation on reverting a data or migration change. For low-risk documentation changes, do not add a heavyweight rollback process without a real need.

Do not remove an existing pattern or fallback until its replacement is approved, available to affected consumers, and verified under local policy. Preserve the current approved behavior while the decision is pending.

## Keep linked work and status aligned

Update the debt record with implementation links, affected files or design artifacts, dependencies, status, and changed evidence. If remediation reveals a different cause or a useful platform variation, revise the record and seek the appropriate decision before expanding scope. Split a record when one item contains unrelated owners or remedies; keep a traceable relationship to the original evidence.

Before handoff, state what changed, what remains, which compatibility concerns were checked, and what evidence the reviewer should inspect. A merged change or completed ticket is not closure evidence by itself.

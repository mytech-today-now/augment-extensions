# Map Documentation Impact

Select documentation candidates from the actual change. A changed source file does not automatically make every related document stale.

## 1. Establish the change boundary

Read the current diff and the evidence explaining the change. Inspect affected interfaces, configuration, schemas, tests, rules, and authorized project records. Separate behavior changes from formatting or internal refactors when the evidence supports that distinction.

For each externally meaningful change, ask whether it alters a user action, supported interface, configuration choice, operational procedure, example, constraint, or durable decision. Include a document only when it could describe that changed fact or help a reader act on it.

Check these candidate kinds when they fit the change:

- README instructions, public references, and module guides.
- Examples, tutorials, and operational procedures that use the changed interface.
- Decision records when an authorized durable choice or rationale changed.
- Generated indexes, exports, or local overrides when their documented source is affected.

## 2. Identify candidate kinds and update owners

For each candidate, use repository policy and file metadata to identify its role. A document may be a canonical source, maintained guide, generated output, example, local override, historical record, or an unclassified copy. Do not infer authority from a filename or location alone.

Record a compact impact map using the consuming project's format:

```markdown
| Change | Candidate | Kind and authority | Owner or generator | Action and reason |
|---|---|---|---|---|
| Verified behavior change | `path/to/guide.md` | Maintained guide, owner listed in project docs | Documentation owner | Update supported instructions |
| Internal rename | `path/to/overview.md` | No affected claim found | Unknown | No change, rationale recorded |
```

The rows are placeholders, not repository facts. Keep the map proportional to the change. Record `unknown` when ownership or authority is not documented.

## 3. Include generated and local surfaces carefully

Check whether a candidate is generated, mirrored, exported, or locally overridden. Find its documented source and update mechanism before editing. A generated output may be what readers consume while its source or generator is the correct edit point.

Do not regenerate over local edits or expand into a full documentation inventory without a reason. If the owner or safe update path is unclear, leave the file intact and carry that question into review.

## 4. Decide whether a candidate is in scope

Mark each candidate as update, reviewed with no change, deferred, conflicting, or unknown. Give a short reason for no change when readers might expect one. Do not promise that all project documentation is current when only a change-specific set was reviewed.

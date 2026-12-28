# Safe Context Compaction

Compact context before a long conversation, large tool output, or tight context window makes important requirements or verification evidence hard to recover. Compaction is a transfer of task state, not permission to discard requirements or claim that a summary is the source.

## Signals to compact

Use a visible context meter, known capacity, accumulating transcript and tool output, or the expected size of the next required phase. Compact when the remaining working space may be too small for that phase and a handoff can reduce repetition safely. Follow a supplied warning threshold when one exists. Do not treat an illustrative threshold as a universal rule.

## Preserve in the handoff

1. The objective and acceptance criteria in clear terms.
2. User instructions, constraints, and accepted decisions, clearly identified as such.
3. Budget scope, hard limits, expected and high-case estimates, actual usage only when evidenced, uncertainty, and remaining capacity if known.
4. Current worktree or task state, completed changes, active work, and remaining work.
5. Key decisions and rationale as concise conclusions. Do not include private chain-of-thought.
6. Verification commands actually run, their outcomes, and checks that remain unrun or unverified.
7. Source paths, durable records, and references that let the next worker inspect original evidence.
8. Unresolved questions, risks, and the next concrete safe action.

Do not include secrets, credentials, access tokens, private chain-of-thought, or sensitive user data that is not needed to resume. Redact sensitive diagnostics and point to an appropriately protected source when available.

## Compact in a safe order

1. Remove repeated explanations, stale exploration, and low-value output that can be reread from a source.
2. Preserve exact requirements, hard limits, safety checks, decisions, and evidence references.
3. Replace long tool output with a short conclusion, the relevant path or command, and a note about what the output established.
4. Mark summaries as summaries. Never quote a conclusion as if it were original source text.
5. Review the compacted handoff against the ledger and acceptance criteria before continuing.

If a fresh worker cannot determine what is authorized, what remains required, or whether a check ran, restore the missing source evidence before proceeding. Do not continue based only on a guessed reconstruction.

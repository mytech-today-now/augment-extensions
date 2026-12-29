# Summarization and Compaction

Summaries reduce retrieval cost. They do not become the source of truth, and they must not make uncertain or incomplete evidence sound settled.

## Preserve resumable task state

When a long interaction needs a compact handoff, retain only what a future worker needs to continue safely:

1. The active goal and acceptance criteria.
2. User constraints, authorized actions, and accepted decisions.
3. Concise decision outcomes and reasons, without private chain-of-thought.
4. Completed work and current task state.
5. Evidence references, exact checks run and their results, and checks not run or not verified.
6. Open questions, blockers, risks, and the next concrete action.

Preserve exact constraints and source paths. Replace repeated discussion and long tool output with a short conclusion and a pointer to the original evidence. Label the result as a summary.

## Keep certainty bounded

- Separate observed facts, user decisions, assumptions, and recommendations.
- Keep unknown, disputed, stale, failed, and unverified states visible.
- Do not transform an estimate into a measurement or a proposed decision into an accepted decision.
- Do not omit a safety condition or acceptance criterion just to make a handoff shorter.
- Reopen the source when a summary is ambiguous or cannot establish what was authorized or verified.

```text
Status: summarized handoff, fictional example
Verified: module manifest validation passed in the recorded run
Not verified: interactive browser rendering
Source: task log and command output retained in the project workspace
```

Do not copy private chain-of-thought, secrets, credentials, raw sensitive diagnostics, or entire transcripts into a handoff.

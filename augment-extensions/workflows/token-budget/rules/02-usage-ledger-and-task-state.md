# Usage Ledger and Task State

Keep a small ledger when work spans multiple steps, agents, sessions, or a meaningful budget. It should make the current task and its evidence resumable without implying access to a meter that was not observed.

## Ledger fields

Include only fields useful for the task, but retain these distinctions:

| Field | Record |
|---|---|
| Objective | User-approved task in plain language |
| Acceptance criteria | Required outcomes and checks, kept distinct from suggestions |
| Budget scope | Unit, time interval, included work and calls, source, and hard or estimated status |
| Estimates | Expected and plausible high case by phase, assumptions, uncertainty, and safety margin |
| Actual usage | Value, unit, authoritative meter or evidence, time observed, and what it includes; otherwise `unknown` |
| Decisions | Accepted user or owner decisions, separately from assumptions and generated suggestions |
| Progress | Completed work, current work, and remaining actions |
| Verification | Planned checks, executed checks, results, and unverified behavior |
| References | Relevant paths, source records, outputs, and where to find original evidence |
| Stop state | Remaining budget if known, warning or stop condition, and safe next action |

## Update rules

1. Establish the baseline and scope before work. Do not call a running estimate an actual.
2. Update the ledger at meaningful phase boundaries and before handing off or compacting context.
3. Reconcile actual usage only when an authoritative meter or other named evidence is available. Record the source and coverage. If there is no such evidence, leave actual usage unknown.
4. Account for retries, failed calls, and tool results according to the budget's defined scope. Do not assume a failed request was free.
5. Never reset or subtract consumed budget because work was retried, compacted, or handed to another agent. Preserve the original cap and carry forward known consumption.
6. Point to source evidence instead of copying large outputs into the ledger. A summary is a navigation aid, not the original evidence.
7. Keep user instructions and accepted decisions separate from assumptions and suggestions. Ask before changing an accepted requirement or hard limit.

## Compact template

```text
Objective:
Acceptance criteria:
Budget scope and authority:
  Hard limit:
  Estimates and assumptions:
  Actuals and evidence, or unknown:
Warning / compaction / stop conditions:
Accepted decisions:
Completed:
In progress:
Remaining:
Verification: planned | executed | passed | failed | not run | unverified
Source references:
Next safe action:
```

The template is a starting point, not a substitute for the task's actual acceptance criteria or project records.

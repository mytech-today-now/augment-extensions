# Synthetic Example: Knowledge Change Review

This fictional example demonstrates a partial review. The names, paths, limits, decision references, evidence, and outcomes below are invented for illustration and do not describe a real service or production policy.

## Change under review

A fictional service named Paper Harbor changes its accepted import batch limit from 100 rows to 200 rows. The reviewed revision is `example-rev-7`. A code diff changes the input validator, and a focused test accepts 200 rows while rejecting 201. No deployed system or external API was inspected.

## Knowledge map excerpt

| Record | Kind | Authority evidence | Owner | Update method |
|---|---|---|---|---|
| `src/import/limits.ts` | Implementation | Current reviewed revision | Import team | Maintained source |
| `tests/import-limit.test.ts` | Behavior check | Boundary assertions at 200 and 201 | Import team | Test suite |
| `docs/api/import.yaml` | Generated reference | Header identifies the schema generator | Unknown | Generator command not confirmed |
| `docs/runbooks/imports.md` | Maintained procedure | Current repository documentation policy | Operations owner not identified | Review and manual change |
| `decisions/DEC-014.md` | Decision record | Existing record explains the 100-row choice | Decision owner unknown | Project decision convention |
| `workflows/knowledge-sync` | Shared guidance link | Local link record shows the linked version | Repository maintainer | Augx link workflow |

This partial map names unknown owners and a generator command rather than guessing them.

## Impact and evidence review

| Change or fact | Evidence | State | Candidate | Action |
|---|---|---|---|---|
| Validator now accepts 200 rows | Source diff and focused boundary test | Verified | API reference | Identify and review the generator before running it |
| Old runbook says 100 rows | Runbook text in the current revision | Stale | Import procedure | Request the operations owner to review a correction |
| The earlier 100-row rationale still applies | Decision record mentions an upstream capacity constraint | Unknown | `DEC-014` | Ask the decision owner whether the rationale or choice changed |
| Linked knowledge-sync content changes with this code | No evidence of a module source update | Unknown | Module link | No automatic refresh; do not modify the link |

## Decision history handling

The code and test verify current behavior, but they do not prove that the old capacity rationale was reconsidered or that a new limit is approved for every environment. The example reviewer leaves `DEC-014` untouched and asks its owner whether a separate approved amendment is needed. No new decision is recorded in this example.

## Review outcome

The reviewer can safely report that the checked implementation accepts up to 200 rows at `example-rev-7`. The generated API reference is not regenerated because its command and owner are unknown. The runbook and decision update remain blocked on owner review. The module link is unchanged because no relevant shared module change was found.

The outcome is partial. It does not claim that the API reference, runbook, decision history, deployed service, or external behavior is synchronized.

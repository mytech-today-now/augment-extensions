# 04. Run Mutations Safely

Run against an isolated copy, disposable worktree, or other project-approved environment. Confirm the process cannot overwrite the original source or unrelated local work. Keep generated files and reports in a known run location. Use the consuming project's normal dependency and configuration controls.

Contain test side effects. Do not run tests that could mutate production systems, shared data, real accounts, or external services against those targets. Use approved disposable data and test doubles or isolated services where they preserve the behavior the assessment needs to observe. Remove or block credentials that are not required. Obtain the authorization required by the consuming project before any destructive, costly, external, or irreversible activity.

Set a time and resource budget that fits the question. A targeted run gives quick feedback on a named risk. An incremental run can focus on changed or recently uncertain code. A broader run can provide wider evidence at higher runtime and review cost. Select the smallest scope that can answer the decision and expand only when useful.

Monitor the run. Preserve logs and raw results. Stop and report infrastructure, safety, resource, or environment failures separately from mutant outcomes. A partial run is not a complete score unless the selected tool explicitly defines and reports it that way.

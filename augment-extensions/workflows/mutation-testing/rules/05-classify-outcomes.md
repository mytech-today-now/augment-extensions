# 05. Classify Outcomes Accurately

Outcome names and meanings vary by tool and version. Consult the selected tool's documentation and preserve its raw categories and counts. Do not silently merge categories to make a result simpler or more favorable.

Review at least these distinctions when they apply:

- **Killed:** the tool reports that the selected tests detected the mutant under its documented conditions. This describes that mutant and run, not every behavior of the tests.
- **Survived:** the mutant was not detected according to the tool. It may reveal a test-oracle gap, but can also be irrelevant, equivalent, outside the intended behavior, or affected by another limitation. Investigate it before judging.
- **Uncovered or not reached:** the tool reports that relevant mutated code was not exercised or reached. Use the tool's exact definition; it is not interchangeable with a surviving assertion.
- **Timed out:** execution exceeded a configured limit. A timeout is not automatically a kill. Preserve it as a timeout unless the tool documentation says otherwise.
- **Invalid or uncompilable:** the mutation or generated program could not be built or executed. Keep it distinct from test detection and diagnose tool or source compatibility as needed.
- **Equivalent:** a reviewer or tool has a supported basis to conclude the mutation does not change the relevant behavior. Difficulty killing a mutant is not proof of equivalence.
- **Flaky or inconclusive:** the result was unstable, interrupted, or otherwise not decisive. Record the attempts and keep it separate from a stable outcome.

Use only categories the selected tool defines. If its labels differ, map them only when its documented semantics justify the mapping and retain the original label in the report. Keep infrastructure failures and baseline failures separate from mutant classification.

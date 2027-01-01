# 01. Understand the Measurement and Scope

Before interpreting a percentage, identify what the selected tool measured, how it formed the denominator, and which decision the result is meant to support. A collected measurement and the policy threshold applied to it are separate things.

## Keep the measures distinct

- **Line coverage** reports which lines in the measured source were executed by the selected tests. It does not show that an assertion checked the line's intended behavior, that every relevant decision outcome ran, or that unexecuted code is defective.
- **Branch coverage** reports which decision outcomes the tool recognizes and observed. Depending on the tool and language, this may include outcomes of conditionals, switch arms, short-circuit expressions, or other control-flow edges. It can reveal an untested decision that still appears as a covered line. Check the tool's definition because branch models differ.
- **Mutation testing** introduces selected behavior-changing edits, called mutants, and observes whether the selected tests detect them. It asks whether tests distinguish some representative changes within a selected scope. Results depend on the operators, mutants, test suite, tool, configuration, and outcome definitions. It is not another way to express line or branch coverage.

If a tool labels a result "mutation coverage," record that tool's documented definition. Do not assume it means the same thing as killed-mutant percentage or another tool's mutation score.

No coverage measure proves that requirements are complete, assertions are strong, behavior is correct, or a release is safe. Review behavior and test oracles as separate evidence.

## Verify what the tool measures

Inspect the selected tool's configuration and report before using the result. Confirm:

- Which tests ran, which were selected or skipped, and whether all required test processes completed.
- Which source files and file types are included, and how the tool treats files that no test reaches.
- Whether instrumentation observes the source, transpiled output, bundled files, generated code, or another build representation.
- How source maps associate executed output with authored source, and whether the maps match the revision being tested.
- Whether generated, vendored, test, fixture, declaration, or build-output files enter the denominator.
- How test filters, environment variables, caching, parallel workers, and test selection alter the result.
- How the tool handles branches, ignored lines, excluded code, mutation categories, and unmeasured files.

Coverage instrumentation can change execution or timing. Build tools can transform or duplicate source. A changed include pattern, test filter, source map, or generated-file rule can change the denominator even when the authored behavior did not change. Verify current tool behavior rather than inferring it from a familiar report label.

## Record the measurement context

For a result used by policy, retain enough context to understand and repeat it:

- Tool name and version, configuration path or revision, and relevant options.
- Source revision, build or transpilation step, environment, and test command or selected test inventory.
- Included source scope, excluded paths with reasons, and the denominator for each reported metric.
- Line and branch counts separately, plus branch semantics where they affect interpretation.
- Mutation categories, score formula, numerator, denominator, and treatment of exclusions or inconclusive cases when mutation testing is used.
- The baseline or comparison point, report location, collection time, and relevant changes in test or source scope.

Keep raw reports or machine-readable evidence when project policy permits. Keep human summaries traceable to those reports. Do not present an aggregate percentage without its scope and denominator.

# Proposal

## Why

Vitest 4 currently receives the intended coverage percentages outside its supported threshold setting, so CI can pass without enforcing those budgets. The release gate needs an explicit production source inventory and must fail when coverage evidence is missing or incomplete.

## What Changes

- Apply the existing line, branch, function, and statement budgets through Vitest 4's supported coverage threshold configuration without lowering them.
- Measure the CLI TypeScript and executable workflow sources, while excluding tests, generated output, declarations, and examples.
- Make the CI Vitest command enforce coverage separately from the Jest inventory and report clearly when no valid coverage inventory is produced.
- Add an isolated rehearsal proving an under-covered source set fails and a fully covered source set passes; document both test inventories.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `ci-release-validation`: require the Vitest coverage gate, distinguish it from Jest coverage, and reject missing or incomplete coverage evidence.

## Impact

Changes affect `vitest.config.ts`, package scripts, the release-validation workflow, coverage verification scripts, README and publishing documentation, and the `ci-release-validation` specification. No dependencies or published interfaces change.

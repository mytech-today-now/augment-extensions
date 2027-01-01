# Design: Data protection lifecycle workflow

## Module shape

Use the existing `workflows` module convention: `module.json`, a navigable README, numbered rules with an index, an examples guide, a worksheet, and a synthetic scenario. Keep the manifest inventory and `guiAssets` explicit. Do not add companion metadata files unless the workflow-module convention requires them.

## Lifecycle boundaries

The process begins with accountable purpose and classification decisions, continues through data-flow minimization and control selection, then verifies evidence and defines reassessment triggers. A suspected leak is an immediate alternate entry point. Authorized containment and escalation do not wait for documentation to finish.

Ownership, labels, retention, severity, exceptions, notification, and external actions remain with the consuming organization's approved people and process. Missing decisions are recorded as gaps. The workflow records evidence scope and limits rather than converting an unavailable check into a pass.

## Module relationships

No manifest dependency is added. The README links to the existing coding standards for implementation details, domain rules for broader privacy governance, and incident response for the general incident lifecycle. The module remains useful when none of those companions are linked.

## GUI and package behavior

The module uses the current manifest-driven discovery, search, display, browse, link, and unlink paths. Focused source tests and the package verifier will exercise its declared documentation and preserve disposable consumer state. A generic behavior result is sufficient; no registry entry or GUI code path is justified.

## Evidence and examples

No external standards or legal claims are needed for the workflow. The scenario uses only fabricated values, distinguishes fictional local policy from reusable guidance, and records a partial result where deletion evidence is missing. Templates prohibit unnecessary personal data and secrets.

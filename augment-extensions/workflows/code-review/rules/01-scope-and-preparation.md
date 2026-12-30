# Scope and Preparation

Start with the behavior the change is meant to provide. A diff shows edits, but does not by itself establish the intended result or whether connected behavior is correct.

## Establish the review scope

- Identify the change, its stated purpose, and the expected behavior.
- Find acceptance criteria in the request, repository requirements, specifications, or the project's established review record.
- Identify changed files and the code paths, data, interfaces, and callers they affect.
- Identify relevant unit, integration, compatibility, and regression tests from repository configuration and documentation.
- Inspect surrounding code, configuration, call sites, data flows, and prior behavior when the diff alone cannot show the effect.
- Record the branch or revision reviewed when the project's process requires it.

Keep author statements distinct from repository evidence. A proposal or code comment can explain intent, but does not establish that the implementation or a test enforces it. If intent or acceptance criteria are missing, state the uncertainty and use the project's clarification process.

## Choose review depth

Focus on paths and behavior changed by the work, then expand to connected behavior where an interface, shared state, permission boundary, or compatibility contract could be affected. Scale investigation to the potential impact and the evidence available. Do not describe the entire repository as reviewed when only a subset was examined.

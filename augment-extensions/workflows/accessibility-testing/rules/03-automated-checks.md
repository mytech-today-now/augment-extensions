# Automated Checks

Use project-supported automation to find detectable issues and preserve regression coverage. Match each check to the changed behavior and the project target.

## Select Existing Project Checks

Inspect the consuming project's scripts, test utilities, CI configuration, and dependency policy. Where useful, select among:

- Static analyzers and accessibility rule checks already used by the project.
- Accessibility scanners against rendered components or pages.
- Component tests for semantics, accessible names, state changes, keyboard behavior, and error messages.
- Browser tests for important user flows and supported viewport or input conditions.
- Existing CI checks that report the relevant rules and scope.

Prefer current project tools and fixtures. Do not prescribe installing a new tool or dependency without a demonstrated gap and clear fit with project maintenance, runtime, and policy.

## Interpret Results

An automated result can establish that a specific rule ran against a specific input and reported a result. Record the tool and relevant version, rules or criteria covered when known, target page or component, environment, and output.

Automation may miss barriers that need task context or human judgment, including whether a label communicates the intended meaning, focus order makes sense, instructions are understandable, an interaction is discoverable, or a screen-reader user can complete the flow. A scanner may not exercise every state, input method, browser, or assistive technology combination.

Review findings in context. Confirm the affected state and criterion, check for false positives, and consider false negatives caused by coverage limits. Resolve or document disagreement with the project owner. Do not dismiss a finding solely because another tool did not report it.

## Avoid Unsupported Conclusions

No findings from automated checks means only that those checks did not report an issue within their tested scope. It does not establish that untested flows, states, criteria, platforms, or assistive technology combinations work. Combine automation with relevant manual evaluation and project review. Never use automation alone to claim WCAG conformance.

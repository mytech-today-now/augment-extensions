# Synthetic Example: Design Review Report

This fictional report illustrates how to separate evidence, interpretation, recommendation, and limitations. The design, brief, screenshot, finding, and outcome are synthetic. No test or measurement was run for this example.

## Scope and evidence

- **Artifact:** fictional workshop registration form, revision R3.
- **Goal:** make the registration action easy to identify while keeping save-for-later available as a secondary option.
- **Evidence:** one screenshot of the default desktop state supplied with the fictional review request.
- **Requirements:** the brief names "Reserve a seat" as the primary action and "Save for later" as secondary.
- **Preference:** the owner describes the visual tone as friendly. No specific palette is required.

## Verified finding VD-1

- **Location:** action row at the bottom of the registration form in the supplied screenshot.
- **Observation and evidence:** "Reserve a seat" and "Save for later" use the same filled treatment, apparent size, and weight in the captured default state.
- **Basis:** the synthetic brief defines one primary action and one secondary option.
- **Impact:** the screenshot does not visually distinguish the action the brief prioritizes. This may make the intended next step less apparent during a quick scan; the example has no user-study evidence about that effect.
- **Recommendation:** apply the project's existing primary and secondary action treatments, then review both actions in the relevant states.
- **Priority:** Medium, suggested for this example only because no project severity vocabulary was supplied.

## Assumptions

- The screenshot represents the current default state of revision R3.
- The two action treatments shown are intended to be interactive controls.

## Unresolved questions

- Which themes and action states does the project support?
- Is there an approved project token or component for secondary actions?

## Not assessed

- Contrast values, because the screenshot colors were not measured and exact color data was unavailable.
- Keyboard focus, pointer and touch behavior, responsive layouts, error states, and assistive-technology output, because they are not represented in the supplied screenshot.
- Whether users actually confuse the actions, because no usability evidence was supplied.

## Separate preference note

The owner called the tone friendly. The screenshot uses a blue palette, but no requirement or design-system rule conflicts with that choice. Palette preference is not reported as a defect.

## Outcome

The report records one verified visual conflict with the synthetic brief. It does not establish accessibility conformance, behavior in other states, user confusion, or acceptance of the recommendation.

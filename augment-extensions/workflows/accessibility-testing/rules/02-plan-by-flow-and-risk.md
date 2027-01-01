# Plan by Flow and Risk

Select a proportionate, risk-based set of checks for changed behavior. A catalog or checklist is a prompt for planning, not a requirement to run every item on every interface.

## Identify the Test Scope

For each change or review:

1. List affected user flows, entry points, components, states, and completion or recovery paths.
2. Identify which content, input, navigation, feedback, timing, or presentation changed.
3. Note supported platforms and user-agent combinations for the scope.
4. Consult project requirements and identify the relevant normative criteria where established.
5. Consider potential barriers, impact on essential tasks, shared components, and uncertainty.
6. Select checks that directly exercise those risks. Include regression coverage when it can prevent a known issue from returning.

Prefer end-to-end task outcomes for critical flows and focused component checks for reusable behavior. A changed shared component may affect more flows than the page where it was edited. Ask the project owner about impact when the supported scope is unclear.

## Build a Small, Traceable Plan

For each selected check, record:

| Field | Record |
|---|---|
| Flow and state | The user task and UI state the check exercises |
| Risk or requirement | The observed risk or established project criterion |
| Method | Existing automated check, manual procedure, or both |
| Environment | Platform, browser or user agent, and relevant configuration |
| Expected behavior | The project requirement or observable result |
| Owner | Who will run, review, and follow up on the check |

Do not expand a change into a product-wide audit unless the project requests that scope. If the change requires a broader evaluation than the available time or environment allows, state the gap and owner.

## Keep Plans Current

Update the plan if implementation changes the affected flow, a finding exposes another state, test infrastructure changes, or the selected environment no longer represents supported use. A previous result may be stale after a relevant code or dependency change.

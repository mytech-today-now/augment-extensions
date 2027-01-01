# Component Specification Template

Copy this worksheet for one component contract. Replace bracketed fields with evidence or decisions from the consuming project. Delete fields that do not apply and note why if their absence could confuse implementation. Do not use example values as product policy.

## Identity and status

- **Component name and status:** [Proposed, approved, implemented, or project-specific status]
- **Product area and decision owner:** [Project source and authorized owner]
- **Intended consumers:** [People, pages, components, or services]
- **Applicable sources:** [Existing component, design system, platform, accessibility, and compatibility references]

## Purpose and boundary

- **User or system need:** [Responsibility this component supports]
- **Supported use cases:** [Cases covered by this contract]
- **Non-goals:** [Responsibilities deliberately excluded]
- **Boundary evidence:** [Existing implementations, repeated behavior, consumers, or reason to keep the boundary local]
- **Composition and collaboration:** [Children, slots, nested components, data flow, ownership, and omission behavior]
- **Known limits:** [Content, platform, localization, or other constraints]

## Public contract

| Name | Kind | Type or shape | Required or default | Constraints | Observable behavior and owner |
|---|---|---|---|---|---|
| [Name] | [Input, output, event, slot, method] | [Type] | [Required or exact default] | [Allowed values and relationships] | [Meaning, data flow, ownership, and failure behavior] |

- **Validation and errors:** [Rule source, timing, feedback, error owner, and data preservation]
- **Side effects:** [None, or each authorized effect and its owner]
- **Compatibility:** [Affected consumers, local version/deprecation policy, and migration if needed]

## Variants and configuration

| Public choice | Supported values | Observable difference | Supported combinations or precedence |
|---|---|---|---|
| [Choice] | [Values] | [Behavior] | [Combination rules] |

- **Internal details that are not public API:** [Implementation choices consumers cannot depend on]
- **Token, API, composition, or configuration decision:** [Follow the consuming project's conventions and source]
- **Unsupported combinations:** [Validation and expected outcome]

## Applicable states and transitions

List only states that change what users or consumers observe, can do, or must provide.

| State | Owner and entry trigger | Visible or announced result | Available actions | Exit, persistence, or recovery |
|---|---|---|---|---|
| [State] | [Owner, event, and guard] | [Result] | [Actions] | [Transition and lifetime] |

| Current state | Event | Guard | Next state | Side effect and recovery |
|---|---|---|---|---|
| [State] | [Event] | [Condition and source] | [State] | [Effect or safe recovery] |

- **Precedence and invalid combinations:** [Conflicts, rejected inputs, and defined behavior]
- **Asynchronous behavior, if applicable:** [Pending, repeated calls, stale results, cancellation, failure, retry, and ownership]

## Accessibility and interaction

- **Semantic structure and accessible name:** [Platform-native semantics and relationships]
- **Keyboard and focus:** [Reach, activate, move, dismiss, focus indication, and restoration]
- **Pointer, touch, or other supported input:** [Applicable operation and constraints]
- **Status and error communication:** [Visible and assistive-technology feedback]
- **Contrast, motion, reflow, localization, and other applicable checks:** [Project source and expected behavior]
- **Conformance claims:** [State only what was validated, with method and scope]

## Usage examples and acceptance

- **Correct use:** [Example that matches this API and its defaults]
- **Common misuse:** [Invalid use, violated rule, and correction]
- **Acceptance checks:** [Starting condition, event or value, expected outcome, and evidence method]

## Unresolved decisions

| Decision | Why it affects the contract | Owner or next step | Blocking? |
|---|---|---|---|
| [Decision or `None`] | [Impact] | [Responsible owner or process] | [Yes or no] |

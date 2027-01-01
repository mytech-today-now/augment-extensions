# Illustrative Component Specification: Topic Filter

This fictional example demonstrates a component contract. The name, options, wording, and behavior are illustrative choices, not repository facts, product policy, or a universal selection pattern. The pseudocode is not a framework API or runnable implementation.

## Identity and purpose

- **Component:** Topic Filter
- **Status:** Proposed example only
- **Need:** Let a user choose topics that a parent list uses to filter its results.
- **Intended consumer:** A fictional resource-list page.
- **Responsibility:** Present topic choices and report the proposed selection to the caller.
- **Non-goals:** Fetching resources, filtering the result collection, persisting the selection, defining taxonomy policy, or styling outside project tokens.
- **Boundary basis:** The list page owns query and result behavior. The filter owns only its selection presentation and user input.

## Composition and ownership

The caller supplies the group label, available options, selection mode, current selected identifiers, and disabled state. The caller owns the selected value and updates it after receiving a selection event. The component does not save data or call a service. Its focus is transient interaction state; selection remains caller-owned.

## Public contract

| Name | Kind | Type or shape | Requirement and default | Behavior |
|---|---|---|---|---|
| `label` | Input | Non-empty text | Required | Names the group for all users |
| `options` | Input | Array of `{ id, label, disabled? }` | Required; unique IDs; each label is non-empty | Defines the available choices and per-option availability |
| `mode` | Input | `single` or `multiple` | Optional; default `multiple` | Limits selected values to zero or one in `single`, and any valid set in `multiple` |
| `selectedIds` | Input | Array of option IDs | Required; default is not implicit | Authoritative current selection supplied by the caller |
| `disabled` | Input | Boolean | Optional; default `false` | Prevents changing any option while retaining the supplied selection |
| `onSelectionChange` | Event | Callback with `nextIds` | Required by the consumer when interaction is enabled | Reports the proposed selection; performs no I/O and returns no component-owned state |

The caller must supply unique option IDs and selected IDs that exist in `options`. In single mode it must supply at most one selected ID. Invalid input is a contract violation. The component shows no invalid selection and emits no event merely because it rendered; the caller must correct the input. A project may add a development diagnostic through its normal conventions.

After activation, the component emits the next selected ID array. It does not optimistically change its authoritative selection. The caller must update `selectedIds`; until that input changes, the displayed selection remains as supplied. The caller validates and applies any product filtering.

## Variants and combinations

| Public variant | Behavior | Combination rule |
|---|---|---|
| `multiple` | Each enabled option can be independently selected or cleared | Default mode; selected IDs contain zero or more unique available IDs |
| `single` | Selecting one enabled option replaces the prior selection | Selected IDs contain at most one available ID |

No visual variants or raw style values are public in this example. The adopting project chooses visual roles through its existing tokens and component conventions. `disabled: true` applies to the group in either mode; it retains selected values but prevents changes. A disabled option cannot be changed by user input.

## Applicable states

| State | Owner and trigger | Observable behavior | Exit or recovery |
|---|---|---|---|
| Empty | Caller supplies no options | The group communicates that no topics are available according to the consuming project's content pattern | Caller supplies options |
| Selected | Caller supplies one or more valid `selectedIds` | Native choice controls expose which options are selected | Caller supplies a changed selection |
| Focused | User reaches an enabled option | Focus is visible and follows the platform's native group behavior | User moves focus or leaves the group |
| Disabled | Caller sets `disabled`, or an option is marked disabled | The affected choice cannot be changed; existing selection remains conveyed | Caller enables it or changes the available options |

Hover and pressed appearance are transient platform interaction states, not API values. Loading, success, and error states do not apply because this component performs no asynchronous work and owns no request.

| Current state | Event | Guard | Next state | Side effect and recovery |
|---|---|---|---|---|
| Enabled selection | User activates an enabled option | Group and option are enabled; input satisfies the mode cardinality | Component emits a proposed `nextIds` value | Caller replaces its selection input if accepted; no persistence occurs in the component |
| Enabled selection | User activates a disabled option | Option is disabled | Selection is unchanged | No event is emitted |
| Disabled group | User attempts to change an option | Group is disabled | Selection is unchanged | No event is emitted |

## Accessibility and interaction

For this fictional web version, the group uses the platform's native grouping and choice controls: a fieldset and legend with checkbox controls in multiple mode, and an equivalent labeled native single-choice group in single mode. Each option's label names its control. A production version must follow its consuming project's supported semantics and accessibility baseline.

Native controls provide their documented keyboard operation. The implementation preserves visible focus, reports selected and disabled states semantically, and does not require hover, color, or motion to understand an option. The group label is exposed once, errors are not fabricated by the component, and the parent decides whether a changed result count needs status feedback. Contrast, target sizing, zoom, localization, and any custom-control behavior are verified against the consuming project's current requirements; this example establishes no conformance claim.

## Usage examples

Illustrative pseudocode for a correct multiple-selection use:

```text
TopicFilter
  label: "Topics"
  options: [{ id: "billing", label: "Billing" }, { id: "delivery", label: "Café & Delivery" }]
  mode: "multiple"
  selectedIds: ["billing"]
  onSelectionChange(nextIds): caller replaces selectedIds with nextIds
```

Common misuse: passing `selectedIds: ["billing", "delivery"]` with `mode: "single"`. This violates the cardinality constraint. The caller must choose the intended single selection before rendering; the component does not guess which value to discard.

Another misuse is reusing the same ID for two options. IDs are the stable identity for selection, so duplicates make the contract ambiguous and must be corrected by the caller.

## Acceptance checks

- In multiple mode, activating one enabled option emits a next value that preserves other selected IDs and adds or removes only the activated ID.
- In single mode, activating another enabled option emits only the new ID.
- Disabled group and option states prevent changes and preserve the supplied selection.
- Empty options produce the defined empty presentation without exposing a phantom selection.
- Invalid selected IDs and invalid single-mode cardinality do not cause an event during render; the caller corrects the input.
- Keyboard, focus, semantics, visible state, and assistive-technology behavior are checked using the adopting project's supported methods.

These are example checks only. The example was not implemented or tested.

# Accessibility and interaction

Use this rule for templates, form flows, dialogs, menus, custom controls, and responsive behavior.

## Start with native semantics

- Use elements for their built-in purpose: buttons for actions, links for navigation, headings for structure, lists for collections, and form controls for input.
- Give every form control a visible label associated with its input. Use instructions and error text where a label alone does not communicate the required format.
- Preserve native keyboard behavior and browser focus unless a documented interaction pattern requires a custom control.
- Use ARIA to add a missing semantic relationship or state, not to replace an appropriate native element.

## Make state and feedback perceivable

- Expose validation errors in text and connect them to the affected field. Do not rely on color, a placeholder, or an icon alone.
- Announce asynchronous status or completion when users need to know an action changed content outside their current focus.
- Keep error, loading, disabled, selected, and expanded states visible and programmatically available.
- When displaying a list, keep focus stable as data changes and provide a useful empty state.

## Manage focus for custom flows

Keep interactive elements in a logical tab order and show a visible focus indicator. Do not remove outlines without providing a clear replacement. Avoid positive `tabindex` values that override document order.

For dialogs, popovers, or other overlays, follow a recognized interaction pattern: move focus appropriately when opened, keep keyboard interaction within the active modal when required, close predictably, and return focus to the invoking control. Use the project's tested component library only when its behavior matches the need.

## Check responsive interaction

Test narrow viewports, zoom, long labels, validation messages, and keyboard-only use. Avoid fixed widths and touch targets that prevent reflow or operation. Prefer the application's existing CSS system and do not add a styling framework only to implement one component.

Use browser and assistive-technology testing appropriate to the feature. Automated checks help find defects but do not prove conformance or usable interaction by themselves.

## Example: associate field feedback

Keep a visible label and give the error a stable relationship to the input. Set `error` only after validation has run.

```vue
<label for="email">Email address</label>
<input id="email" v-model="email" type="email" :aria-invalid="Boolean(error)"
  :aria-describedby="error ? 'email-error' : undefined">
<p v-if="error" id="email-error" role="alert">{{ error }}</p>
```

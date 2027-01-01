# Component Purpose and Boundaries

## Start with the need and consumers

Before proposing a reusable component, identify:

- The user or system responsibility it supports.
- The people, components, or services that consume it.
- The supported use cases and the contexts where it is inappropriate.
- Existing implementations, components, patterns, product requirements, and design-system guidance that apply.
- Evidence for reuse, such as repeated compatible behavior, independently maintained consumers, or a clear shared change reason.

Search the consuming project's documented component source and code before adding a new contract. Do not infer reuse from similar names or appearance alone. Record when the evidence is limited to one use case.

## Define a cohesive responsibility

State what the component is responsible for and what it delegates. A useful boundary tends to group behavior that:

- Serves one recognizable user or system responsibility.
- Has related state and a coherent reason to change.
- Can be described through a small public contract.
- Is used or reviewed consistently by identified consumers.

These are decision signals, not a numerical formula. A single current consumer may justify a component when it establishes a deliberate product boundary or avoids meaningful duplication. Repeated markup alone does not prove that behavior should be shared.

Include explicit non-goals. Say which decisions belong to a parent, caller, service, design system, platform layer, or separate workflow. Define the boundary so it neither accumulates unrelated policies nor hides behavior its consumers need to control.

## Avoid abstraction without evidence

- Do not create a general component only because a second hypothetical use might appear later.
- Do not centralize two similar-looking surfaces when their behavior, content, ownership, or change lifecycle differs materially.
- Do not make an oversized component own unrelated data, state, validation, layout, and service effects merely to reduce the number of files.
- Do not split a cohesive component into wrappers or helpers unless the split improves reuse, ownership, independent change, testability, or comprehension.
- Do not add a public option for an internal detail that consumers have no supported reason to choose.

Prefer the smallest boundary that gives its named consumers a stable and understandable contract. Revisit it when new evidence shows that responsibilities or use cases have changed.

## Describe composition and collaboration

Explain how larger experiences use the component and how consumers provide content. Depending on the project, this may use children, slots, named regions, render data, nested components, or another composition mechanism. These terms are examples; follow the consuming technology and its conventions.

For each extension point, state:

- What content or collaborator it accepts and any shape or ordering constraints.
- Whether the component owns, transforms, filters, or only displays the provided value.
- Which component owns selection, validation, loading, errors, persistence, and side effects.
- Which nested components may be substituted and what semantics must remain intact.
- Whether a consumer can omit the region and what users observe when it is absent.

Composition should expose meaningful variation without requiring consumers to reproduce internal structure or duplicate behavior. Do not add slots as a substitute for a clear responsibility.

## Boundary decision record

For a new shared component or a consequential boundary change, record the need, consumers, existing alternatives checked, evidence for reuse, ownership, non-goals, and remaining uncertainties. Follow the consuming project's decision process for proposals and approvals. If the owner or approval route is unknown, keep the status proposed and identify that gap.

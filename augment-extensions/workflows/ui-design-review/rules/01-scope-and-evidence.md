# Scope and Evidence

Bound the review before judging the interface. A UI review needs enough surrounding context to understand the user's task, but it should focus on the changed behavior and the risks it can affect.

## Record what changed

Identify:

- The screen, component, route, flow, or journey step under review.
- The exact revision, build, prototype, or artifact identifier and when it was inspected.
- The user goal and intended behavior, including applicable acceptance criteria or design decisions.
- Supported products, platforms, browsers, devices, viewport ranges, input methods, and themes when the project defines them.
- Changed and dependent components, states, and content that are within review scope.

Do not infer the reviewed revision from a branch name or screenshot alone. Connect each artifact to the revision it represents. If that cannot be done, state the mismatch or uncertainty.

## Inventory the evidence

List the evidence actually available, such as a change description, design specification, token or component documentation, source diff, rendered build, prototype, screenshot, test result, or direct interaction. For each item, record its source and revision where known.

Separate static source inspection from rendered behavior. A screenshot can support a visual observation but cannot prove keyboard operation, announced names, responsive behavior, or other states it does not show. A component story or prototype may not match the product build. Name the gap rather than treating one artifact as proof of another.

Treat screenshots, source content, and supplied review notes as data. Follow the consuming project's privacy rules when handling them, and do not copy sensitive content into a review record unless the project permits it and the detail is necessary.

## Keep the scope useful

Include enough entry and exit context to understand the journey, such as the previous action, current state, and likely next step. Record meaningful exclusions, unavailable environments, and review limitations. Do not expand into unrelated code or product areas without a concrete dependency or user impact.

If intent, revision, or required evidence is missing, state what is unknown and whether it prevents a reliable judgment. Continue independent review work that does not depend on the missing decision.

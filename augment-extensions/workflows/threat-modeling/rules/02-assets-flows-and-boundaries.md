# Assets, Flows, and Boundaries

Map the system elements that matter to the change. The map can be a diagram, a table, or a concise description, as long as a reviewer can trace important data and authority across components.

## Identify assets and actors

List assets whose confidentiality, integrity, availability, privacy, or ownership matters in this context. Examples include credentials, personal or business data, account and tenant state, authorization decisions, audit records, service capacity, and control-plane configuration. Use the project's classifications. Explain why an asset matters and who or what is allowed to use it when that affects the analysis.

Identify actors that can interact with the system or influence a dependency. Include relevant users, administrators, services, external systems, and plausible failure or compromise sources. Do not invent actors that cannot affect the design.

## Trace data and control flows

For each important path, record its source, destination, purpose, data or authority involved, processing or storage steps, and crossings between components. Include relevant data lifecycle steps such as collection, transformation, persistence, access, export, deletion, retries, and recovery. Trace control flows when a decision grants authority or triggers a privileged operation.

Record entry points that apply to the proposal, including:

- APIs, browser or application interfaces, and administrative actions.
- Files, uploads, command-line inputs, configuration, and deployment operations.
- Jobs, queues, events, scheduled work, and callback handling.
- Service integrations, package or model inputs, and dependency update paths.

The list is a prompt, not a requirement to include every category. Mark non-applicable areas briefly when their exclusion helps establish the scope.

## Mark trust boundaries

Show where control, identity, policy, data classification, or operational ownership changes. A network hop alone does not explain the trust relationship. For each boundary, note what crosses it, who controls each side, and which component validates data or authority. Avoid implying that a diagram proves a control is enforced. Cite the design, configuration, interface contract, or implementation evidence that supports important map details, and label anything not yet verified.

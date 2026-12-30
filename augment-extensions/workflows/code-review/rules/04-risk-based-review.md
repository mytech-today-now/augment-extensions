# Risk-Based Review

Review behavior against requirements, not only formatting or style. Select review areas based on the changed behavior, its context, and the consuming repository's policies. A checklist is a prompt for judgment, not proof that every area was examined.

## Consider relevant areas

- **Correctness:** Does the implementation meet stated behavior and acceptance criteria, including boundary and failure cases?
- **Security and authorization:** Are inputs, identities, permissions, secrets, trust boundaries, and privileged operations handled as required?
- **Privacy and data integrity:** Does the change collect, expose, retain, transform, or delete data in a way that matches policy and preserves required invariants?
- **Errors and resilience:** Are expected failures handled safely, with useful diagnostics and appropriate retry, recovery, or cleanup behavior?
- **Compatibility:** Could interfaces, persisted data, configuration, supported platforms, or dependent callers be affected?
- **Performance:** Could the change create material latency, memory, resource, or scaling effects for supported use?
- **Accessibility:** Where user-facing behavior changes, can people operate and understand it through supported interaction modes?
- **Tests:** Do relevant tests exercise the changed behavior and meaningful regressions? Test presence or model-generated tests do not establish correctness by themselves.

Trace a concern to a concrete code path and requirement. Mark an area not applicable with a brief reason when that helps interpret the review. Do not manufacture a defect to fill out a checklist.

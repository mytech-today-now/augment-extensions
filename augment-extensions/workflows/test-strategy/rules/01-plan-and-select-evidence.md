# Plan and Select Testing Evidence

## Purpose

Choose evidence from the behavior and risks a change introduces. Do not start from a fixed test pyramid, preferred tool, or percentage target.

## Plan from project context

Before choosing test activity, identify:

- Requirements, acceptance criteria, user or system behavior, and compatibility expectations that may change.
- Changed code, configuration, data flow, architecture boundaries, dependencies, and failure paths.
- The impact of an incorrect result, including effects on users, data, availability, safety, privacy, money, and operations.
- Uncertainty, novelty, known defects, prior incidents, and areas where current documentation is incomplete.
- The consuming project's test, security, accessibility, performance, review, and release policies, including applicable tools and environments.

For each important behavior or risk, state the question that evidence must answer. Record the selected activity, reason, scope, owner, environment, and result to collect. Also record assumptions, untested concerns, and why an apparently relevant test type was omitted. A project can combine or rename activities to match its architecture.

Prefer distinct evidence for distinct questions. Several tests that exercise the same boundary in the same way may add cost without increasing confidence. Keep a test when it covers an important risk or catches a different class of failure. Reconsider it when its purpose is unclear or its behavior is already proven elsewhere.

## Compare test types

### Unit tests

Unit tests exercise isolated behavior, such as a function, module, or small object boundary, with controlled inputs. They are useful for decision branches, value transformations, validation, and edge conditions because feedback is often fast and failures are localized. Their limits include hidden assumptions in mocks and the absence of evidence about component wiring, persistence, network behavior, or whole workflows.

Use them where local behavior can be stated precisely. Include meaningful boundaries and invalid inputs when those cases matter. Do not treat a large number of unit tests as proof that integration behavior works.

### Integration tests

Integration tests check interactions between components, persistence, adapters, or dependencies. They help reveal schema, serialization, configuration, transaction, and wiring mismatches that isolated tests can miss. They may need more setup and can still cover only the dependencies, data, and environment chosen for the run.

Use them where a change crosses a boundary whose behavior matters. State which dependencies are real and which are substituted. A local database integration result does not establish production availability or production-data correctness.

### End-to-end tests

End-to-end tests exercise an important user or system workflow across multiple integration boundaries. They can show whether a realistic path works as assembled. They tend to cost more to set up and diagnose and may be sensitive to timing, environment, or test data. A small, deliberate set of high-value paths is often easier to maintain than repeating every branch at this level.

Use them when the project needs evidence for a critical workflow as a whole. Identify the system boundaries actually crossed and any downstream services replaced with fakes or sandboxes.

### Contract tests

Contract tests check compatibility expectations between a consumer and provider, such as fields, status behavior, event shape, or supported protocol versions. They can catch drift without exercising every provider implementation detail. They only cover expectations that are encoded, and they do not prove provider uptime, real-world performance, or every semantic interpretation.

Use them when separately changed or deployed components rely on an explicit interface. Name the contract version or expectation and which side supplied or verified it.

### Exploratory testing

Exploratory testing is human-directed investigation guided by a question or charter. It is useful for uncertain, novel, high-impact, or difficult-to-script behavior, including unexpected sequences and usability concerns. It depends on the investigator's context and observations, so it is less repeatable than an automated check unless the scope and discoveries are recorded. An AI agent cannot claim to have performed human exploration unless a person actually did it.

Use a focused charter that identifies the build, user context, target environment, risks to probe, duration or stopping condition if the project uses one, and how to record findings. Exploration complements automated checks; it does not replace a project-required approval.

## Connect cross-cutting concerns to evidence

Regression, acceptance, accessibility, security, and performance describe concerns or goals that may be evaluated at more than one test level. Select a suitable activity based on the requirement and risk. For example, an accessibility concern might need automated semantic checks and keyboard review; a security boundary might need focused unit or integration checks plus human review; a performance objective might need a controlled load scenario. Do not add any of these as a mandatory layer when the change and local policy do not call for it.

## Record the decision

A strategy record can include:

- Change, affected requirements, expected behavior, and risk or impact assumptions.
- Chosen test types and the question each one answers.
- Tests or exploratory work intentionally omitted and the rationale.
- Named or identified performers and accountable decision makers.
- Data, environment, dependency substitutions, and access authorization.
- Expected evidence, known limitations, follow-up gaps, and conditions that trigger a replan.

Use the project's existing design, issue, review, or release record when available. The [example](../examples/fictional-reservation-flow.md) shows one possible format; it does not establish policy.

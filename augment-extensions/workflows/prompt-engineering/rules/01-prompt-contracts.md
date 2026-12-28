# 01. Prompt Contracts

Define the observable task before choosing prompt wording. Use this rule with the [prompt contract template](../templates/prompt-contract.md), then map its acceptance criteria to [evaluation cases](02-evaluation-and-regression.md). Apply the trust boundaries in [security and evidence](05-security-privacy-and-evidence.md).

## 1. Establish the task boundary

Record these facts before drafting:

1. **User goal and audience:** What outcome did the user request, and who or what consumes it?
2. **Available context:** Which files, messages, retrieved material, and tools are in scope? Which information is unavailable?
3. **Inputs:** What is required, optional, malformed, stale, or untrusted? Identify the source and format of each input.
4. **Desired outcome:** Describe an observable result that can be checked, including required output fields or files.
5. **Scope and exclusions:** State what the prompt may change or decide and what is outside scope.

Do not convert an assumption into a fact. Mark assumptions, identify who can resolve them, and define what to do while they remain unresolved.

## 2. Write testable requirements

For every requirement, specify an observable pass condition. Prefer “returns `needs_input` and asks one focused question when the repository path is missing” over “handles missing context well.” Keep criteria individually testable and connect them to cases before adoption.

Specify the following where they matter to the task:

- **Allowed data and tools:** Name the inputs and operations that are permitted. An adapter cannot grant more access than the canonical contract.
- **Constraints:** Preserve required compatibility, security, privacy, style, and scope boundaries. Distinguish hard requirements from preferences.
- **Output contract:** Define format, required fields, ordering, length bounds, and how an absent value is represented. Say whether extra prose is allowed.
- **Error handling:** Define behavior for invalid, incomplete, contradictory, or unreadable inputs and failed tools.
- **Fallback:** State when to ask a question, return a partial result with limits, refuse an unsafe action, or stop without changing anything.

When sources disagree, describe which trusted instruction controls and how to report the unresolved conflict. Do not silently invent a tie-breaker.

## 3. Structure the prompt around the contract

Use only sections that help the target perform the task:

1. Purpose and intended audience.
2. Trusted task instructions and relevant context.
3. Input boundaries and untrusted data handling.
4. Task steps and allowed actions.
5. Acceptance criteria and output format.
6. Missing-input, error, refusal, and safe-stop behavior.

Use precise verbs and concrete nouns. Remove duplicated rules, decorative role claims, and examples that do not clarify a requirement. Keep one authoritative statement for each constraint and link supporting policy where it lives.

For work with several constraints or evidence sources, ask the model to check each acceptance criterion and reconcile evidence before drafting, then return only the requested output and a concise explanation grounded in inspectable sources or checks. Do not ask it to reveal private chain-of-thought, hidden reasoning traces, or confidential internal analysis.

## 4. Resolve uncertainty without fabrication

- Ask for the smallest missing fact that changes the next action.
- If work can safely continue, state the assumption and constrain the result to known evidence.
- Label unknown, unavailable, inferred, and conflicting information distinctly.
- Do not claim to have read a file, used a tool, or verified a behavior without evidence.
- Stop before a consequential action when authority, scope, or required inputs are unclear.

## 5. Review the contract

Before evaluation, confirm that the contract:

- expresses the user's goal without broadening it;
- separates required outcomes from optional preferences;
- names permissions and data limits;
- defines measurable outcomes for each acceptance criterion;
- has a useful fallback for missing or unsafe inputs;
- avoids conflicting or redundant instructions; and
- can be evaluated without secrets or private user data.

Record unresolved questions. Do not mark the prompt ready merely because the wording is polished.

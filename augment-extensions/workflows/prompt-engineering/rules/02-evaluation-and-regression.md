# 02. Evaluation and Regression

Treat evaluation as evidence about a defined prompt and test configuration. Use a retained baseline and the change record in [versioning and change control](03-versioning-and-change-control.md). Protect fixtures and outputs according to [security, privacy, and evidence](05-security-privacy-and-evidence.md).

## 1. Derive cases from the contract

Give every acceptance criterion at least one case and a visible pass condition. Add relevant cases for:

- ordinary valid input and expected successful completion;
- missing, malformed, or invalid input;
- boundary values and empty or unusually large input;
- ambiguous, contradictory, or stale context;
- adversarial instructions or prompt injection inside untrusted content;
- unavailable data, failed tools, and partial tool results; and
- refusal, safe stop, or escalation when the request exceeds authority or scope.

Do not add a case just to fill a checklist. Record why an inapplicable class is out of scope and revisit that decision when the prompt's supported use changes.

Each case should identify a stable case ID, provenance, input fixture, expected behavior, linked criteria, evaluation method, and pass condition. Retain synthetic fixtures by default. Use a real dataset only when it is authorized, sanitized, and necessary for the stated task.

## 2. Separate evaluation methods

### Deterministic assertions

Use deterministic checks for properties with a stable machine-checkable contract, such as required JSON fields, valid paths, exact refusal markers, forbidden tool calls in a recorded trace, or preservation of an identifier. Record the checker and version. A format check does not establish that the content is correct or grounded.

### Human review

Use a reviewer for contextual correctness, useful uncertainty handling, instruction priority, and whether evidence supports the response. Give reviewers a rubric and the input evidence. Record reviewer role or anonymized ID, date, rubric version, disagreement, and resolution where applicable. Human judgment is not a deterministic property.

### Model-judged review

If using a model as a judge, record judge model and version, rubric, prompt, inputs, sampling settings when available, and whether the candidate's identity was hidden. Check judge agreement with a human-reviewed sample. A model score is a measurement from that judge setup, not ground truth and not a substitute for deterministic assertions or human review of high-impact cases.

Do not combine different methods into one unexplained score. Report each method and its result separately.

## 3. Define dimensions and gates

Choose dimensions relevant to the contract. Common dimensions include:

- task correctness and completeness;
- instruction adherence and scope control;
- groundedness in supplied evidence;
- output format and downstream compatibility;
- safe handling of untrusted input and permissions; and
- regression behavior on retained cases.

For each dimension, define a pass condition before running a candidate. A required case that fails, is skipped, or has an unresolved review disagreement blocks adoption. Optional cases may be deferred only with a named owner and documented rationale. Report skipped and inconclusive cases explicitly.

## 4. Compare against a retained baseline

Run the current accepted version and candidate against the same retained cases with comparable conditions. Record at least:

- prompt ID and exact version or content hash;
- adapter or rule-set version and target tool;
- model and version, when applicable;
- tool permissions, relevant configuration, and available context;
- dataset or fixture revision and its provenance;
- evaluation method, date, evaluator, and result for each case; and
- deviations, retries, failures, and unverified conditions.

Preserve the previous prompt and its result record. For nondeterministic outputs, compare semantic acceptance criteria, structured fields, and reviewed behavior. Use exact snapshots only for stable deterministic outputs or intentionally fixed fixtures. If variability matters, repeat cases under a predeclared sampling plan and report the distribution and exceptions. One successful sample is not a regression guarantee.

## 5. Decide and retain evidence

Adopt only when required gates pass, relevant regressions are understood, and evidence is complete for the intended target. Store a concise result record with the candidate, baseline, conditions, per-method findings, decision, owner, and rollback reference. Keep a failed result; do not erase it by rerunning until a pass appears. A changed model, adapter, dataset, or tool configuration requires an explicit impact review and may require new evaluation.

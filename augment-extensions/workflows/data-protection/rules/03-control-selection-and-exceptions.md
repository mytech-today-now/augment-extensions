# Control Selection and Exceptions

Choose safeguards for the approved purpose and mapped data path. The choice belongs to the consuming organization and its system owners. This workflow helps record the rationale and evidence; it does not configure or enforce a control.

## Tie each control to its reason

For each data category and trust boundary, record:

- the local policy or handling requirement;
- the sensitivity, purpose, threat, recipient, and operational boundary considered;
- the control selected and the role that owns it;
- where and when it applies, including copies and derived data;
- what evidence will show the expected behavior;
- limits, dependencies, and remaining risk.

Consider least privilege and access review, separation between roles or tenants, encryption and key ownership, tokenization or redaction, safe logging, approved retention and deletion, backup and restore behavior, and third-party handling. Choose only controls that fit local policy and can be operated and checked in the consuming system.

For implementation details, consult `coding-standards/data-protection`. Use current provider and platform guidance when those technologies are in scope. Neither this workflow nor a linked module proves that a control is enabled or effective.

## Record exceptions as decisions

An exception record should identify:

- the decision owner and approval reference;
- the exact system, data, purpose, and control scope;
- rationale and alternatives considered;
- compensating safeguards and evidence for them;
- residual risk and who accepts it;
- an end date or review trigger set by the authority;
- conditions that end or reopen the exception.

Keep a request distinct from approval. Missing documentation, a verbal assumption, or a control that happens to be absent does not create an exception. If an exception is unapproved, expired, or outside its scope, record that state and escalate it.

## When no suitable control is available

Do not claim the risk is handled because a control was planned. Record the gap, affected paths, known exposure, available compensating measures, and decision owner. Request an authorized decision to reduce the data use, defer the change, accept risk for a bounded period, or choose another design. If information may already be exposed, use the suspected-leak rule in parallel.

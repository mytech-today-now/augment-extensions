# 05. Safety, Privacy, and Operations

## Protect inputs and outputs

Treat prompts, rules, retrieved content, model output, evaluation notes, and test data as potentially untrusted or sensitive. Minimize collection and access. Prefer synthetic, public, or appropriately de-identified cases when they are adequate. Remove secrets and unnecessary personal information. Do not move data into a new provider, tool, or storage location unless the consuming system's rules permit it.

Follow the consuming project's retention, deletion, access, and incident-response requirements. Record only the detail needed to reproduce and review a result. Use safe references for protected material rather than copying it into a broadly accessible report.

## Keep authorization and user protections in force

The consuming system owns permission to run an experiment and determines eligibility, assignment, consent, notice, and production exposure. Do not infer consent or approval from technical access. Do not use live users or production data without the required authorization and protections. Do not let an experimental prompt, rule, tool, or variant bypass existing security, safety, policy, or authorization controls.

Offline fixtures should not contact providers or external services unless the separately approved evaluation requires them. Any live or shadow collection needs its own data-handling review and controls.

## Plan for stop and recovery

Before a risky run, name an owner, monitoring signals, stop conditions, escalation path, and method to disable or roll back the candidate. Tie each condition to an observable event and an action. Use staged exposure only when the consuming system supports it and its required approval has been obtained. Keep the baseline or another safe fallback available during any approved exposure.

Before execution, confirm that:

1. The evaluation owner has authority for the chosen mode and data.
2. Inputs, outputs, access, storage, and retention follow the consuming project's rules.
3. Stop, escalation, fallback, and rollback actions have an owner and a clear trigger.

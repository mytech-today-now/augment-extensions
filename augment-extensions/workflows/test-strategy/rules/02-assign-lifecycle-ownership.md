# Assign Testing Lifecycle Ownership

## Purpose

Make clear who performs testing work and who is accountable for the decisions that give the work meaning. Project roles may be combined, but each relevant responsibility needs an actual owner under the consuming project's process.

## Identify performers and accountable owners

For a change, name a person or an identifiable project role for each applicable responsibility. State who does the work, who makes or accepts the decision, and who must be consulted or informed if the project's process defines those relationships. A role label is not an identified owner until the consuming project can route the decision to an actual person or team.

To make the map usable:

1. List only the responsibilities that apply to the change and its risks.
2. Identify the performer for each planned test activity and the accountable owner for the related decision.
3. Confirm that the consuming project can route each open question, failure, and approval request to its actual owner.
4. Record any unassigned work as a gap with a project-approved follow-up owner or decision.

| Responsibility | Example performers | Accountability to identify |
|---|---|---|
| Plan the strategy | Change lead, developer, QA specialist, AI agent drafting options | Project owner who accepts scope, risk, and untested gaps |
| Design test cases | Developer, QA specialist, subject matter reviewer, AI agent proposing cases | Test or code owner who reviews whether cases match requirements |
| Implement automated tests | Developer, test engineer, AI agent drafting code | Maintainer or reviewer who approves the change under project policy |
| Execute checks | CI runner, developer, test operator, AI agent invoking a permitted command | Operator or project owner who confirms the target and run scope |
| Review results | Developer, QA specialist, domain reviewer, agent summarizing output | Named reviewer who interprets failures and limitations |
| Triage failures | Code owner, service owner, security or operations specialist | Owner who decides whether to fix, investigate, or follow the established exception process |
| Accept behavior or release | Authorized product, technical, or release owner | Project-designated approver, following its own approval policy |
| Maintain strategy and tests | Code and service maintainers, QA or platform team | Owner responsible for keeping tests relevant as the system changes |

The table gives examples, not required job titles. A project can assign multiple responsibilities to one person, split them across teams, or use a different model. Keep decision accountability explicit when the performer and approver differ.

## Bound AI agent work

An AI agent may help identify risks, draft a test plan, propose cases, write test code, invoke authorized commands, and summarize captured output. The record must distinguish proposed work from implemented work and executed checks. It must identify the command or evidence source, scope, environment, and observed result before claiming a run.

An agent must not imply that it observed a person performing exploratory testing, approved a release, accepted a risk, or made a project-owned decision unless that action is supported by an authorized process record. Human review and approval must follow the consuming project's policy. Do not invent an approval requirement when the project has not established one.

## Check ownership as work changes

Update the ownership map when test responsibility changes, a system boundary gains a new owner, a test moves to another environment, or a follow-up gap remains unresolved. Before handoff, tell the next owner what evidence exists, what it does not establish, and what decision or maintenance action is still theirs.

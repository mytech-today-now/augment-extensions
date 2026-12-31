# AI Coding-Tool Migration

An AI coding-tool migration changes the agent's instruction, permission, model, context, integration, and user-workflow environment. Treat those as separate contracts. A similar file name or a successful first response does not prove semantic parity.

## Inventory source behavior

Inspect project and user-level settings only where the project owner authorizes access. Record the actual scope and source for:

- Repository instructions, rule files, prompts, templates, exclusions, and path-based activation.
- Commands, skills, hooks, agents, subagents, slash workflows, and their invocation or auto-loading rules.
- MCP servers, plugins, APIs, IDE integrations, source control, issue trackers, and other connected systems.
- Models, provider or account restrictions, context limits, routing, fallback, and data-use requirements.
- Read, write, shell, network, file-system, approval, workspace-trust, and escalation permissions.
- Secrets, tokens, OAuth grants, environment variables, local-only settings, and credential rotation ownership.
- User workflows such as planning, editing, testing, review, approvals, context recovery, and team onboarding.

Mark user-global, machine-local, team-managed, project-shared, and generated state distinctly. Do not copy private settings or credentials into a repository.

## Map by intent and effective behavior

Create a mapping table with the source item, its intended outcome and activation conditions, target candidate, semantic differences, security impact, verification method, owner, and status. Preserve important conditions such as file scope, ordering, precedence, invocation, trust level, output format, and approval requirements. If the destination cannot express the behavior, document the gap and agree on a replacement or accepted loss. Do not imply feature parity.

For every proposed target feature, verify the exact installed version's official documentation and inspect the effective destination configuration. Product availability may differ by account, plan, platform, organization policy, and execution environment.

## Preserve permissions and credentials

- Start from least privilege. Compare effective file, shell, network, MCP, plugin, and model permissions, not only written allowlists.
- Test at least one allowed and one denied action for every material boundary. Verify the denied action has no side effect.
- Review plugins, skills, hooks, and commands for executable content, permitted tools, external access, and indirect credential exposure before enabling them.
- Do not copy API keys, OAuth tokens, cookies, or personal settings into instructions, prompts, examples, logs, or shared configuration. Re-provision credentials through the approved secret manager and reauthorize integrations under the destination's least-privilege scopes.
- Verify that target context excludes sensitive paths and that approved services and model choices meet project data policy.

If an integration cannot be tested safely with a disposable or read-only fixture, keep it disabled and record the owner decision required before enabling it.

## Pilot and recover

Use an isolated branch or disposable project first. Test whether intended instructions load at the right scope, commands or skills trigger only as expected, generated edits follow the project's behavior contracts, checks can run, permissions allow intended actions and deny prohibited ones, and integrations authenticate with the expected scope. Record the model and tool version, settings, prompts, inputs, and observable outputs without storing secrets.

Roll out to a limited group before broad adoption when the project workflow permits. Keep the source tool and its configuration available until owners accept the destination behavior and the recovery plan is verified. Define how users resume work, restore source settings, revoke destination access, and recover edits if the pilot is stopped.

Do not claim that the destination is configured, secure, supported, or equivalent until the appropriate owner has reviewed the effective setup and the required checks have passed.

```text
source_intent: <instruction, workflow, integration, or permission>
target_candidate: <verified mapping or no equivalent found>
security_check: <allowed and denied behavior to test>
status: <verified, uncertain, unsupported, or owner decision required>
```

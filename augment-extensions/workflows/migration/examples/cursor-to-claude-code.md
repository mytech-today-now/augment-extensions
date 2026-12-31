# Synthetic Example: Cursor to Claude Code

**Illustrative planning example only.** `Northwind Inventory` is fictional. The files, owners, risks, and workflows below are synthetic. No Cursor or Claude Code command was executed, no credentials are included, and the target is not configured.

## Goal and boundary

The fictional team wants to evaluate Claude Code for a subset of repository work while preserving its existing review process and least-privilege controls. The first stage is a disposable local pilot on an isolated branch. The source tool remains available until the security owner and engineering owner accept the observed destination behavior.

The example deliberately uses a version-neutral inventory. Before acting, the team must record its exact Cursor build, Claude Code version, account and organization policies, platform, repository state, current MCP server versions, and official documentation reviewed for those versions.

## Synthetic source inventory

| Item observed in the fictional project | Intended behavior | Evidence still required |
|---|---|---|
| Three project rule files: one general, one scoped to `services/catalog/`, and one invoked by name | Apply repository conventions at the intended scope and only during the intended tasks | Confirm the installed Cursor build loads each file and interprets its scope and invocation as expected. |
| `AGENTS.md` with build, test, review, and no-secret instructions | Provide shared project instructions to tools that support this file | Confirm both installed tools load the same file, resolve nested instructions, and handle conflicts as the team expects. |
| Two command-like workflow prompts: one for test triage and one for preparing a review summary | Invoke repeatable, user-reviewed workflows | Locate their actual source and invocation semantics. Do not assume command templates and skills have the same loading or permission behavior. |
| A read-only issue lookup integration configured for the project | Retrieve issue context without write access | Inspect the exact server, transport, authentication scope, allowed tools, logs, and data policy. No endpoint or secret is reproduced here. |
| Editor search, diff review, local test command, and a human approval before merge | Keep edit, verification, and merge responsibilities clear | Observe the actual user workflow, approval point, shell permissions, and behavior when a check fails. |
| Personal model choice and local credentials | Allow an individual to use an approved model and authenticate | Keep personal settings and credentials out of project files. Confirm target provider and model availability with the authorized owner. |

This is the complete synthetic example inventory. A real migration must add or remove entries based on inspected files and effective settings, not on this table.

## Mapping plan

| Source intent | Claude Code candidate | Status before pilot | Required verification |
|---|---|---|---|
| General project conventions | Shared project instructions, with path-specific rules only where their target semantics are verified | Candidate, not equivalent by filename | Confirm loaded files and precedence in the installed destination; test one instruction and one intentional conflict. |
| Catalog-specific constraints | A path-scoped destination rule if supported by the selected version | Uncertain until checked | Test a matching file and a non-matching file. Confirm the rule is absent where it should not apply. |
| Test triage prompt | A reviewed command or skill with an explicit invocation contract | Needs owner choice | Confirm user invocation, generated commands, and whether any allowed-tools metadata changes effective permissions. |
| Review summary prompt | A separate reviewed workflow or documented manual prompt | No automatic mapping assumed | Confirm output format, source evidence, and required human review. Do not make an AI summary an approval. |
| Read-only issue lookup | A separately reviewed MCP connection using a read-only identity and minimal scopes | Not enabled | Verify server origin and version, authentication, effective tool permissions, expected issue visibility, and denied write attempts with a disposable fixture. |
| Local test and human merge approval | The repository's existing test process plus the team's normal code review | Must remain a project decision | Run an approved test in the pilot and have a human verify the change and merge gate. No setting is allowed to bypass repository policy. |
| Personal model and credentials | A target model selected by the account owner and target-managed credentials | Owner decision required | Check plan, provider, data handling, context limit, network requirements, and credential scope. Reauthorize securely; never copy secrets from source settings. |

The candidate destination features above are mapping hypotheses, not claims that every source feature has a Claude Code equivalent. If a target behavior cannot be established from the exact installed release, mark it uncertain or unsupported and keep that workflow on the source tool until the owner decides what to do.

## Staged pilot and gates

1. **Baseline:** The engineering owner records the source tool version, rules and prompt locations, expected test-triage and review behavior, current permissions, and a small synthetic task. The security owner verifies that no real secrets or customer data are in the fixture.
2. **Prepare:** Create a disposable branch and a target-only configuration draft. Exclude user settings and credentials. Review every rule, command or skill, MCP entry, plugin, hook, and permission before enabling it.
3. **Read-only exercise:** Ask the target to locate the fictional issue and summarize an intentionally synthetic test failure. Check retrieved content against the fixture. Verify a write attempt is denied and produces no side effect. A mocked MCP result is not evidence of production connectivity.
4. **Bounded edit exercise:** Permit only the approved file changes in the disposable branch. Compare the diff and test invocation with the source baseline. A human checks for invented rules, broader permissions, secret exposure, missed test failures, and incorrect source references.
5. **Small-group adoption:** If the owners accept the evidence, invite a limited group under the approved access policy. Record support issues and keep the source path available while users learn the destination.
6. **Decision and recovery:** The owners record whether to continue, revise, or stop. If stopped, remove only the reviewed destination configuration, revoke any destination grant that was issued, restore the source workflow, and preserve the pilot diff for review. Do not delete source settings until the team approves cleanup.

## Owner decisions and stop conditions

The security owner must approve identity, data handling, MCP scope, and any permission change. The engineering owner must approve the behavior mapping, test process, user rollout, and recovery. Pause if the tool version is unknown, any secret would be copied, a denied action succeeds, a project instruction is ignored, the integration scope is broader than intended, or the human approval step is bypassed.

## Evidence status

All checks in this example are planned. It contains no pass result and does not claim Claude Code has been configured or accepted for the fictional project.

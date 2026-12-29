# Security Scanning Gate

## Use the configured security process

Read the repository's security and incident instructions. Identify configured scans that apply to the changed files and risk, such as dependency and lockfile audits, secret scanning, static analysis, or code scanning. Use the project's documented commands and required scope. Do not add a scanner or a new approval gate just to complete this checklist.

1. Check which scans repository policy requires for this type of change.
2. Confirm whether policy scopes a scan to all changes or only to particular files, dependencies, or events.
3. Run the configured scanner with its documented scope.
4. Record the scanner, command, included and excluded paths, findings, and result.

A dependency scan may apply only when dependencies change, if that is how repository policy scopes it. Secret scanning or code analysis may have a broader scope. Use policy and the actual change to determine applicability rather than assuming every scan is always required or always unnecessary.

Example evidence entry, with values taken from the consuming repository:

```text
Gate: Security scanning
Scanner and command: [configured tool and exact invocation]
Scope: [files, dependencies, or history included]
Findings: [reviewed result or safe finding reference]
Outcome: [PASS, FAIL, NOT RUN, or NOT APPLICABLE]
```

Do not copy candidate secrets into logs, issues, prompts, or reports. A possible unresolved finding is not a pass. Do not describe a partial scan, a failed scanner startup, or unscanned history as a clean security result.

Use only the repository's documented suppression and exception processes. Do not disable a scanner or reduce its scope to silence a finding. If a required scan is unavailable or a material finding is unresolved, stop before commit or export and report the missing evidence without exposing sensitive values.

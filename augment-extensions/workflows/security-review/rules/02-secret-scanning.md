# Secret-Scanning Review Gates

Use the consuming repository's configured scanner or established secret-review process. This guidance does not require a particular product, command, scan mode, or approval workflow.

## 1. Check the relevant change surface

- Read the repository's instructions for scanning and handling findings.
- Identify changed files and generated or copied artifacts that could contain credentials, tokens, private keys, connection strings, or other sensitive values.
- Run the configured scanner over the scope required by repository policy. If no scanner is configured, use the repository's documented manual process and state that no automated scan ran.
- Include relevant commits or repository history when the configured process calls for it. A scan of the current diff alone says nothing about unscanned history.
- Preserve scanner failures, skipped paths, and exclusions in the review record. Do not describe an incomplete scan as a clean scan.

## 2. Handle possible findings safely

- Do not copy a suspected value into an issue, test, log, prompt, chat, screenshot, or review summary.
- Stop further propagation. Redact the value in notes and refer to a file, location, and finding identifier when those details are safe to share.
- Use the repository's established security or incident process to confirm a finding. If a real credential may have been exposed, treat it as exposed until the authorized owner determines next steps. Follow the existing process for revocation or rotation and for any history cleanup.
- Removing a value from the latest diff does not necessarily remove it from repository history or revoke it.

## 3. Resolve false positives and exceptions

- Verify a possible false positive without revealing the candidate value. Record why it is not a credential, such as documented synthetic fixture data, and link to safe evidence.
- Do not suppress, disable, or bypass a scanner to make a review pass. Use the project's documented suppression or exception process when policy permits one.
- Record the affected rule or file, reason, scope, evidence, and any required review or expiry information specified by repository policy. Do not invent approval roles or exception durations.

## 4. Report scan limits accurately

State the scanner and scope only as safely permitted by repository policy, which files or history were included, whether findings were reviewed, and what was skipped. A scanner result is evidence about the scanned scope, not proof that no secret exists anywhere in the repository.

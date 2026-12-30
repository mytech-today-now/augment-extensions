# Human Validation and Disposition

AI output is advisory. A qualified human reviewer must decide whether a proposed finding applies to the actual code, requirements, and rule set, and must consider context and risk that an automated or model review may have missed.

## Validate the review

- Reopen each cited location in the revision being reviewed.
- Confirm that the described path is reachable and that the stated impact follows from repository evidence.
- Check that the cited requirement or rule applies and was interpreted under the project's precedence process.
- Consider relevant counterevidence, mitigations, affected users, and scope before assigning disposition.
- Follow project policy for decisions that require a designated reviewer, security owner, or other authority.

Record whether each finding is confirmed, rejected with a reason, needs more evidence, or handled through another project-defined disposition. Document disagreement and the decision source using the repository's existing review record or process.

Do not treat model output as approval, allow a model to approve its own exception, or imply that a generated summary authorizes a merge or release. This module does not grant approval authority or define who holds it.

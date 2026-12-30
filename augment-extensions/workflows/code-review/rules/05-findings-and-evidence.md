# Findings and Evidence

Report a defect only when evidence supports that the change violates a requirement, expected behavior, or applicable rule. A useful finding gives the author enough information to reproduce or understand the concern and choose a next step.

## Include the essential details

For each finding, record:

1. **Location:** the affected file and a narrow line range or symbol in the reviewed revision.
2. **Evidence:** the observed code path, state, test, configuration, or other repository evidence that supports the claim.
3. **Impact:** the concrete user, data, security, reliability, compatibility, or operational consequence.
4. **Basis:** the requirement, acceptance criterion, expected behavior, or applicable rule, citing its path and section.
5. **Next step:** a practical correction or evidence request when it is useful.

Keep each finding focused on one behavior. Avoid unsupported predictions, personal preference, and style-only feedback that is not required by project policy. If a concern cannot be confirmed, label it as a question or uncertainty and say what evidence would resolve it.

## Follow local severity and status terms

Use the consuming repository's vocabulary and definitions when they exist. If no severity vocabulary exists, a modest suggested scale is:

- **High:** likely serious impact in supported use, such as a material authorization, data-loss, or security failure.
- **Medium:** a concrete behavior failure with meaningful impact under a narrower or conditional path.
- **Low:** limited impact or a narrow edge case with a reasonable workaround.

If the repository has no finding status terms, describe the state plainly, such as open, verified, needs evidence, or resolved. Label an unverified concern as a question rather than assigning it a severity. Do not invent an approved status for accepted risk or an exception; use the project's decision process.

Separate verified findings from questions and from general observations. A passing check does not erase a finding unless the check covers the affected behavior and the evidence supports resolution.

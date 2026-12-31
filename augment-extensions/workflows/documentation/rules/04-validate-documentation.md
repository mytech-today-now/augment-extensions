# Validate Documentation

Choose checks from the consuming project's actual tools and the claims changed. Record the exact check and result. A recommended or skipped check is not a passing check.

## 1. Review content and references

Check the edited text against implementation, approved requirements, project terminology, and neighboring guidance. Verify internal links and heading anchors after edits. Check external destinations only when network access and project policy permit.

Look for command spelling, paths, options, versions, units, dates, ownership, and stated limitations. Confirm every claim has evidence and that an unresolved mismatch remains visible.

## 2. Verify examples and generated output

Use the project's focused example, documentation, build, or integration check when available. Run examples only with the required environment and safe fixture. If you cannot run one, label it accurately and report why.

For each relevant example or generated file:

- Check the example's command, inputs, output, and prerequisites against the current contract.
- Run the documented generator from its canonical source when regeneration is safe.
- Inspect the result for the intended update and unrelated changes.
- Preserve user-authored edits and stop if the generator's safe behavior is unknown.

## 3. Record actual checks

Use a concise record suited to the project:

```text
Check: [exact command or manual inspection]
Result: PASS, FAIL, NOT RUN, or NOT VERIFIED
Evidence: [output, changed files, or specific limitation]
```

Syntax checks, link checks, and tests each establish only what they cover. They do not prove that a decision was approved or that all documentation in a project is complete.

## 4. Respect the project's review gates

Follow required reviewers, accessibility checks, generated-file policies, and publication controls. A local check does not prove hosted, installed, published, or reader-facing behavior unless that surface was checked directly.

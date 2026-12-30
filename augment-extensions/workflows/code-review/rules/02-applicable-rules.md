# Find the Applicable Rules

Before judging a change, read the consuming repository's agent instructions, contribution and review policies, relevant specifications, security or privacy policies, and any required acceptance criteria. Determine the rule precedence and conflict process the repository actually states.

## Identify linked Augment modules

When Augment Extensions is used, inspect the modules linked to the consuming project and read the rules that apply to the changed files and behavior. With the CLI, the usual discovery path is:

```sh
augx list --linked
augx show <module-id>
```

Use the module's README and rule index to select relevant rules. Follow repository instructions when they document a different path or pinned version. Do not assume that every linked rule applies to every change.

When reporting compliance or a conflict, cite the source path and relevant heading or section. For a module rule, include its module ID and rule file path. State when no applicable rule was found rather than implying broader coverage.

## Handle conflict and ambiguity

- Follow the consuming repository's stated precedence and escalation process.
- If two applicable rules conflict, name both sources and describe the conflicting instructions.
- If precedence is not documented or the intended requirement is materially ambiguous, ask the appropriate human through the project's process.
- Do not invent precedence, silently discard a rule, or claim that a model's interpretation is an approved exception.

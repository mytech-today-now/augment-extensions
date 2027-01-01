# 07. Investigate and Improve

Review survivors against the intended behavior, requirements, and test oracles. Inspect the actual mutant and ask whether it represents a meaningful behavior change inside the selected scope, whether a relevant test reaches it, and whether an assertion would distinguish the intended behavior from the mutation.

Separate a missing behavior check from a mutant that is irrelevant, unsupported, unreachable under the selected scope, apparently equivalent, or invalid. Use the selected tool's definitions and project-owned requirements. Record who made an equivalence or scope judgment and its rationale. Keep unresolved classifications unresolved.

When evidence shows a meaningful gap, add a focused test that checks intended behavior. Confirm the unmodified baseline passes, then run the selected mutation again and verify that the intended mutant is detected. Preserve the original and follow-up results as separate records. Do not change production behavior solely to kill a mutant; production changes must be justified by requirements and reviewed through the consuming project's normal process.

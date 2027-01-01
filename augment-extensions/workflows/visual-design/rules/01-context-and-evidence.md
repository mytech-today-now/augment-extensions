# Context and Evidence

Before changing or reviewing a design, establish what the work must do and what evidence can answer the question. A visual artifact is not self-explanatory: its intended audience, purpose, constraints, and target states come from the brief and consuming project.

## Record the design context

Capture what is known about:

- The intended audience, their needs, and the task or message the design supports.
- The product or communication purpose and the primary outcome.
- The artifact type, target platform, output format, and supported viewport or physical dimensions when applicable.
- The content, including labels, data, imagery, languages, and important empty, error, or changing states.
- Project constraints such as existing components, design tokens, brand rules, platform conventions, technical limits, and approved exceptions.
- Acceptance criteria, applicable accessibility requirements, and who can resolve conflicting direction.

Use repository documents, product records, platform guidance, design files, or owner-provided context as evidence. Name the source when it affects a decision. Do not assume a design system exists because a project uses a familiar framework.

## Separate constraints from preferences

Classify each direction as a requirement, a preference, or an open question. A requirement has an identifiable source or acceptance criterion. A preference expresses a desired quality or style but does not override requirements. If the brief says "calm and spacious" without defining a measurable criterion, treat that as a direction to interpret and explain, not as proof that a particular layout is wrong.

Record missing information as an assumption or limitation. Ask for a decision only when the missing information blocks a material choice. Otherwise, proceed with a reversible, clearly labeled assumption and state how it affects the result.

## Identify the evidence boundary

Record the artifact or revision reviewed, its state, and the evidence source. Examples include a source design file, a rendered page, a screenshot, an exported image, a physical proof, or a recorded interaction. Note the viewport, theme, input method, and state only when they are known.

Use evidence that can support the claim. A screenshot can show visible alignment or text emphasis in that captured state. By itself it cannot establish keyboard operation, screen-reader output, responsive behavior, actual contrast values, or behavior outside the captured area. A design source can expose tokens and structure but may not show the rendered result. Record these distinctions before making findings.

## Context record

Use the project's own brief or review format when available. Otherwise, a short record can include:

```text
Audience and task:
Purpose and intended outcome:
Artifact and target platform or format:
Content and states in scope:
Requirements and acceptance criteria:
Preferences:
Existing design system and sources:
Evidence and revision reviewed:
Assumptions, constraints, and unresolved questions:
```

Leave unknown fields explicit. A blank value is not evidence that the requirement does not apply.

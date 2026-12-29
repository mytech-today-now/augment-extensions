# Records and Provenance

Record only enough context to retrieve, verify, and safely use a memory. Adapt the fields to the actual authorized store. The list below is illustrative and does not define a universal schema or interoperability contract.

## Useful fields

- **Content:** one concise claim, preference, decision, or unresolved item.
- **Category and scope:** for example, user preference, project fact, decision, or task handoff; identify whether it applies to one repository, a named project, or a broader user preference.
- **Provenance:** who or what supplied the information and a source reference such as a file path, issue ID, or conversation date when available.
- **Recorded and verified times:** distinguish when the entry was written from when its source was last checked. Do not invent dates.
- **Confidence or uncertainty:** use only when it adds meaning. State whether a fact was directly stated, observed in a source, or inferred.
- **Review or expiry condition:** identify a change, date, task completion, or owner request that should trigger revalidation or removal. Do not invent a universal retention period.
- **Relationships:** optionally name a superseded entry or a more authoritative source.

Keep text factual and brief. Quote only when exact wording matters and reuse is authorized. Prefer a short paraphrase plus a source pointer over a copied document.

## Record example

```text
Content: The sample project uses pnpm for its JavaScript commands.
Category: stable project fact
Scope: fictional Orchard repository
Source: docs/development.md, section "Commands" (fictional source)
Recorded: 2026-10-01; verified: 2026-10-01
Confidence: directly stated in the cited file
Review condition: recheck if the package manager or development guide changes
```

The example is fictional. Keep provenance attached when copying or summarizing an entry so later readers can inspect the original evidence.

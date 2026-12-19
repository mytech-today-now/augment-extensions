# Structured Data and Search Result Appearance

Structured data can help a supported search platform interpret a page or consider it for an enhanced result. It does not guarantee display, improve ranking by itself, or make hidden or misleading content acceptable.

## Add only accurate markup

- Choose a type that accurately describes the page and is supported by the target platform's current feature documentation.
- Ensure every marked-up fact is accurate, current, and represented in visible page content. Do not invent ratings, prices, availability, locations, authorship, events, or affiliations.
- Include required properties and applicable recommended properties from the current feature documentation. Do not copy stale templates blindly.
- Keep the markup on the page it describes and keep canonical, locale, and URL values consistent.
- Prefer a format the consuming project can produce and validate safely. For JSON-LD, encode values as JSON rather than concatenating untrusted text into script markup.

## Validate and qualify the result

- Run syntax validation and the target platform's current structured-data or URL inspection tool where available. Review warnings and the rendered page, not just a green summary.
- A syntax-valid schema.org object may not be eligible for a search feature. Eligibility rules, supported types, and display depend on the target platform and can change.
- Do not mark up fake reviews, hidden material, or content that does not match the page. Do not promise rich results or ranking changes.
- Re-check the current policy before adding markup for review, product, event, organization, article, or other feature-specific content.

Search result title links and snippets may be generated from several page and link signals. Write accurate page content and metadata, then report that the platform controls its final presentation. Current official references are linked in [`../sources.md`](../sources.md).

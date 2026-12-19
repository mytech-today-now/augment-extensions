# SEO Guidance

Project-agnostic guidance for improving search discoverability while keeping content useful, technical controls correct, and claims tied to observable evidence. Canonical module ID: `domain-rules/seo`.

## Overview

Use this module when planning, implementing, or reviewing SEO work for websites, content systems, and web applications. It covers search intent, page content and metadata, internal links, crawling and indexing controls, canonical URLs, redirects and status codes, structured data, rendered content, page experience, local and regional pages, and measurement.

Search platforms change how they crawl pages, select URLs, rank results, and present snippets or other features. These are separate processes. A sitemap, canonical hint, structured-data validator, or performance score does not guarantee crawling, indexing, ranking, traffic, or a particular search appearance. Verify platform-specific behavior against current first-party documentation for the target engine and region.

## Scope and boundaries

- This module is the dedicated, current SEO reference for Augx users. The legacy `domain-rules/seo-sales-marketing` module remains available as a combined marketing and sales package; its older SEO material may use practices that should not be treated as current policy.
- Link [`domain-rules/marketing`](../marketing/README.md) for campaign planning, brand positioning, and paid or owned marketing guidance. Link [`domain-rules/seo-sales-marketing`](../seo-sales-marketing/README.md) only when its legacy combined material is specifically needed.
- This module does not run a crawler, search audit, rank tracker, analytics integration, or remote service. It does not replace the site's accessibility, content, security, or platform-specific engineering standards.
- Use real project evidence and authorized access. Do not fabricate search data, client claims, business locations, rankings, or completed checks.

## Key benefits

- Connect a page's purpose and audience to useful content and clear search-result descriptions.
- Diagnose discovery, crawling, indexing, canonical selection, ranking, and result appearance as distinct outcomes.
- Review robots directives, sitemaps, redirects, duplicate URLs, rendered content, and structured data without treating signals as guarantees.
- Keep SEO work transparent, accessible, measurable, and within the current policies of the target search platform.

## Installation

```bash
augx link domain-rules/seo
```

## Usage

Search, inspect, or browse the module through the canonical CLI and GUI:

```bash
augx search SEO
augx show domain-rules/seo README.md
augx gui
```

For project-specific rules, link `domain-rules/seo`. Use the examples as review aids, then verify behavior against the target engine's current documentation and the consuming project's actual environment.

## Contents

### Rules

- `rules/01-workflow-and-scope.md` - Establish page purpose, audience, platform, evidence, and safe scope.
- `rules/02-content-and-search-intent.md` - Create useful pages with clear titles, descriptions, headings, and links.
- `rules/03-crawl-discovery-and-indexing.md` - Review crawl access, robots directives, links, and sitemap signals.
- `rules/04-urls-canonicalization-and-status.md` - Handle duplicate URLs, canonicals, redirects, and response status.
- `rules/05-structured-data-and-result-appearance.md` - Keep structured data truthful and qualify search-result presentation.
- `rules/06-rendering-performance-and-accessibility.md` - Inspect rendered content and user experience using current platform guidance.
- `rules/07-local-and-regional-search.md` - Apply local or international guidance only to genuine, relevant cases.
- `rules/08-measurement-and-reporting.md` - Verify changes with available, authorized evidence and report limits.

### Examples

- `examples/search-review.md` - A hypothetical page review with intent, findings, and verification notes.
- `examples/technical-launch-checklist.md` - A static launch checklist for crawl and index controls.
- `examples/structured-data/article.html` - Illustrative HTML and JSON-LD whose visible content matches the markup.

Examples use reserved `.invalid` URLs and fictional values. They are teaching material, not production evidence or guaranteed search behavior.

## Verification

Use the consuming project's normal checks. For search-platform checks, identify the exact URL and target engine, inspect the source response and rendered result when relevant, and use the target platform's supported reports or validators. Record what was observed, when it was checked, and what access or environment was unavailable. A validator result proves only the checks performed by that validator.

## Sources and update policy

The official source list and its check date are in [`sources.md`](sources.md). The current references checked on 2026-12-18 focus on Google Search Central and are not a claim that all search engines behave identically. Recheck the relevant source before relying on policy, feature eligibility, tool support, or metric definitions.

## Character Count

36,901 characters, including all module files and metadata. The count is recursive and self-inclusive.

## Version

1.0.0

# domain-rules/seo Specification

## Purpose

Provides project-agnostic, source-backed guidance for improving search discoverability while respecting the consuming site's audience, technology, target engines, and current platform documentation.

## Requirements

### Requirement: SEO guidance is platform-aware and evidence-based

The SEO module SHALL distinguish durable user-focused practices from platform-specific behavior and direct agents to current authoritative documentation when behavior can change.

#### Scenario: Apply current platform guidance
- **GIVEN** an SEO task depends on a search engine's current behavior
- **WHEN** an agent recommends or reviews a change
- **THEN** the agent identifies the applicable platform and verifies the recommendation against current authoritative documentation
- **AND** the agent does not promise rankings, indexing, traffic, or search features

### Requirement: Content recommendations serve the intended audience

The SEO module SHALL guide agents to create useful content for a clear page purpose and search intent without keyword stuffing or unsupported ranking formulas.

#### Scenario: Review a page's content and metadata
- **GIVEN** a page has an identified audience and purpose
- **WHEN** an agent reviews its content, title, description, headings, and links
- **THEN** each recommendation improves clarity, usefulness, or navigation for that audience
- **AND** the recommendation does not rely on fixed keyword density, keyword stuffing, or obsolete ranking myths

### Requirement: Technical guidance distinguishes crawl and index controls

The SEO module SHALL explain the separate effects of discovery, crawling, indexing, canonical selection, ranking, and search-result presentation, including relevant robots directives, sitemaps, status codes, redirects, duplicate URLs, and rendered content.

#### Scenario: Diagnose a page missing from search
- **GIVEN** an agent investigates a page that is absent or represented by another URL in search results
- **WHEN** the agent evaluates the page
- **THEN** the investigation checks access, crawl controls, index controls, response status, rendering, canonical signals, and available platform reports as separate evidence
- **AND** it does not treat a sitemap or canonical declaration as a guarantee of indexing or canonical selection

### Requirement: Structured data guidance is accurate and qualified

The SEO module SHALL require structured data to represent visible page content and satisfy current format and feature guidance for the target platform.

#### Scenario: Add structured data
- **GIVEN** a page has a supported, user-visible entity that benefits from structured data
- **WHEN** an agent proposes markup
- **THEN** the markup matches the page, uses applicable current documentation, and is tested with an appropriate validator
- **AND** the agent describes rich-result eligibility as conditional and does not guarantee display

### Requirement: SEO measurement reports evidence without fabricated outcomes

The SEO module SHALL recommend bounded, repeatable verification using available source, rendered-page, crawler, and search-platform evidence without fabricating measurements or access.

#### Scenario: Report an SEO change
- **GIVEN** an SEO change has been implemented
- **WHEN** an agent summarizes verification
- **THEN** the report names the evidence and limits for each check and separates observed results from expected outcomes
- **AND** it does not claim an unmeasured ranking, traffic, indexing, or user-experience improvement

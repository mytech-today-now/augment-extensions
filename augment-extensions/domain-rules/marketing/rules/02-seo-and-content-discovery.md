# SEO and Content Discovery

Purpose: Make useful content understandable to people, assistive technology, and search systems without promising rankings or manipulating discovery.

## Start with search intent

- Research the words and questions an audience uses, then group them by the task they are trying to complete.
- Choose one clear primary topic per page. Cover related questions only when they help complete that task.
- Use natural language in the title, main heading, URL, and link text. Do not repeat phrases to reach an arbitrary keyword density.
- Prefer original, useful information with sources, examples, and a named author or reviewer where appropriate.

## Write page metadata

Give every indexable page a unique, accurate HTML title and a concise description of its actual content. Google may generate title links and snippets from page content instead of the supplied metadata. There is no universal character count that guarantees display without truncation; preview likely mobile and desktop layouts and keep important words early.

Use one descriptive main heading, a logical heading hierarchy, descriptive link text, and meaningful image alternatives. Do not use the keywords meta tag as a ranking tactic. See the current [Google SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide) and [Search Essentials](https://developers.google.com/search/docs/essentials) (checked 2026-12-13).

## Support crawl and index behavior

- Serve intended public pages with successful responses. Link important pages through ordinary crawlable anchors.
- Use a canonical URL when equivalent pages exist. Redirect retired or moved URLs where suitable; do not canonicalize materially different pages to one page.
- Keep XML sitemaps limited to canonical URLs that should be indexed. Use robots controls for crawl management, not as a reliable way to hide sensitive material.
- Check mobile usability, performance, rendering, image dimensions, and access to required CSS or JavaScript.
- Use descriptive, stable URLs. Avoid publishing duplicate near-identical pages solely to target slight keyword variations.

## Use structured data honestly

Choose a schema type that matches the visible page and current search feature documentation. Prefer JSON-LD when practical. Include complete, accurate properties, validate syntax, and keep structured data consistent with content users can see. Structured data can make a page eligible for a feature; it does not guarantee display or ranking.

Never create fabricated ratings, reviews, author credentials, dates, product availability, FAQ content, or organization details. Check the current [Google structured data introduction](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data) and feature-specific requirements before deployment.

## Maintain helpfulness and trust

Show sources for non-obvious factual claims. Preserve author and reviewer context, explain material updates, and remove outdated advice. First-hand experience, expertise, authority, and trust are quality considerations, not a score that can be faked by adding markup or an author bio.

## Quick check

Confirm that the page answers a real audience need, is accessible and indexable as intended, has unique metadata, uses truthful markup, and makes no ranking guarantee.
# Crawl Discovery and Indexing

Treat URL discovery, crawling, rendering, indexing, ranking, and result presentation as distinct states. A page can be known to an engine without being crawled or indexed, and indexing alone does not establish a ranking or result format.

## Help engines discover useful URLs

- Link important pages from relevant, accessible pages using ordinary anchors such as `<a href="/guides/example">Example guide</a>`. Verify that client-side interactions do not leave important routes without crawlable destinations.
- Keep a sitemap limited to the site's preferred, canonical URLs. Keep its location and entries accurate, use only real modification dates, and follow the target platform's current format and size guidance.
- Treat sitemap submission as a discovery signal. It does not force crawling, indexing, or ranking.
- Remove obsolete or invalid sitemap entries. Do not submit preview, staging, parameter, or private URLs as public canonical pages.

## Apply robots controls intentionally

- Use `robots.txt` to manage crawler access to paths when appropriate. It is not a reliable way to hide a URL or remove it from an index. A blocked URL may still be known through links or other signals.
- Use a supported `noindex` meta directive or response header when the goal is to exclude an accessible page from an engine that honors that directive. The crawler must be able to access the response to see the directive.
- Do not block a page in `robots.txt` when the intended result depends on a crawler seeing its `noindex` directive.
- Check for inherited, template-level, HTTP-header, CMS, and environment-specific robots directives. Confirm that production pages do not inherit accidental `noindex` rules from previews or deployments.
- Robots directives are not access control. Protect private content with authentication and authorization.

## Confirm the actual response

For a named URL, check the response status, redirect destination, relevant response headers, HTML robots directive, canonical link, and whether required assets can load. Compare the raw response with rendered output when scripts or client-side routing produce page content. Check the target engine's current inspection tools when access is available.

Do not use a `site:` query as an exhaustive index report. Treat returned results as a point-in-time search observation, and do not treat absence as proof that a URL is not indexed. Record the evidence and the state it supports. See the official crawl and index references in [`../sources.md`](../sources.md).

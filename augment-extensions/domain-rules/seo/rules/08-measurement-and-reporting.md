# Measurement and Reporting

Make an SEO change observable with evidence that matches the question. Separate implementation checks from search-platform outcomes and user outcomes.

## Define a useful baseline

- Record the affected URLs, page type, change date, target engine, locale, device scope, comparison period, and the available data source.
- Use authorized analytics, search-platform reports, server logs, source inspection, or user research. Respect consent, privacy, retention, access controls, and the project's analytics policy.
- Confirm the report's filters, attribution, time zone, sampling, lag, and known gaps. Search metrics can change with demand, seasonality, competition, platform updates, and technical changes outside the task.
- Do not send automated queries to search engines or scrape search results unless the target platform explicitly permits the method. Use approved APIs and reporting tools where available.

## Verify the layer that changed

- **Source and build:** confirm expected metadata, links, canonical, robots, schema, route, and sitemap output in the artifact being tested.
- **Response and rendering:** confirm the named URL returns the intended status and accessible content in the relevant environment.
- **Platform diagnostics:** use supported inspection or indexing reports to describe what that tool currently reports. A request, submitted sitemap, or successful test is not proof of future indexing.
- **Search results:** record the engine, query, locale, device, date, and tool if result appearance was checked. Do not extrapolate one query to all users or queries.
- **User and business outcomes:** report actual measured clicks, visits, conversions, or task completion with the source and time range. Do not attribute a change to SEO without an adequate comparison.

## State limits plainly

Use concrete statuses such as `PASS`, `FAIL`, `NOT RUN`, `NOT VERIFIED`, or `NOT APPLICABLE`, with a short reason. Distinguish the result observed from the intended result. Do not invent rankings, traffic, crawl events, index status, conversion impact, or performance values. Do not describe a source-level test as a production search-engine result.

When a result is inconclusive, state what evidence or access would make the question answerable. Do not keep changing titles, content, or canonical signals solely because a platform has not yet updated its reports.

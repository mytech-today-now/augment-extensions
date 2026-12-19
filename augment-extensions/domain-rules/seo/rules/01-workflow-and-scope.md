# SEO Workflow and Scope

Use this workflow before proposing content, markup, infrastructure, or measurement changes. SEO work should help people find and use the right page. It cannot ensure that a search engine will crawl, index, rank, or display that page in a particular way.

## Establish the task boundary

1. Identify the page or page family, its intended audience, purpose, owner, and desired user outcome.
2. Identify the target search engine, language, region, device context, and any platform requirements that matter. Do not treat one engine's current behavior as universal.
3. Confirm the project's framework, rendering model, CMS, deployment path, supported URL patterns, and minimum browser or platform requirements from repository evidence.
4. Ask what access is available: source code, staging site, production site, Search Console or other platform tools, analytics, server logs, or user-provided exports. Do not imply access that was not provided.
5. Define what can be verified locally and what requires an authorized external check. Record unknowns instead of filling them with assumptions.

## Review before changing

- Inspect the current page source, rendered content when relevant, HTTP response, canonical and robots directives, internal links, sitemap inclusion, and redirects.
- Check whether the proposed page duplicates, replaces, localizes, or supports another page. Prefer a clear page architecture over many near-identical URLs.
- Preserve existing content, routing, accessibility, security, privacy, and application contracts unless the requested change explicitly includes them.
- Make the smallest coherent change. Do not add an SEO plugin, crawler, tracker, or remote service unless the user asks for it and the consuming project supports it.

## Verify and report

Match each check to the claim it can prove. Source inspection can show declared markup; it cannot prove that a deployed server returns it. A successful fetch cannot prove that a search engine has indexed the URL. A structured-data validator can detect specific errors; it cannot promise a rich result.

Report the URL or files examined, the engine and tools used, the check date, observed results, and limits. Label checks as not run or not verified when required access or evidence is unavailable. Never fabricate searches, data, crawl results, analytics, or production outcomes.

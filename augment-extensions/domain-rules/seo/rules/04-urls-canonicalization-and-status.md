# URLs, Canonicalization, and Status Codes

Choose one stable URL for each distinct piece of content and make the site's links, redirects, sitemap entries, and canonical hints consistent with that choice. Search engines select canonical URLs using their own signals; a declared preference is not a command.

## Handle duplicates and canonical hints

- Identify why multiple URLs exist, such as tracking parameters, sort or filter state, trailing-slash variants, protocol variants, or near-duplicate content.
- Use a permanent redirect when a URL has genuinely moved and the old URL should no longer serve distinct content. Use `rel="canonical"` for suitable duplicate or very similar pages that remain accessible.
- Point internal links and sitemap entries to the preferred URL. Avoid conflicting canonical declarations across HTML, headers, redirects, and sitemaps.
- A canonical declaration is a signal, not an access-control or deindexing mechanism. Do not use `robots.txt` as canonicalization. Do not use `noindex` merely to influence canonical selection when consolidation is the goal.
- Keep language and regional variants distinct when they provide meaningful localized content. Use the target platform's current canonical and alternate-language guidance.

## Return truthful status codes

- Return a successful status only when the requested resource exists and is available.
- Return a suitable not-found status when a resource does not exist. Do not serve a normal success page with only an error message, which can be interpreted as a soft 404.
- Use an appropriate permanent or temporary redirect that reflects the actual move. Avoid long redirect chains and redirecting unrelated retired pages to a generic destination.
- For client-side routes, verify server responses and not-found handling. A browser-rendered error screen does not prove the server returns a not-found status.

## Keep URL changes deliberate

Before changing a public URL, identify backlinks, internal references, canonical tags, sitemaps, locale mappings, caches, and migration requirements. Test the redirect map and destination content. Preserve the old URL's intent when possible and report any external validation that was not performed.

See [`../sources.md`](../sources.md) for current Google guidance on canonical selection, redirects, and meaningful status codes. Other search platforms may use different signals or tools.

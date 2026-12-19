# Hypothetical Technical Launch Checklist

Use this as a review worksheet. Mark each item with evidence from the correct environment. A local source check does not prove production behavior.

| Check | Example evidence to record | Status |
|---|---|---|
| Preferred URL | Exact public URL and the reason it is canonical | NOT RUN |
| Response status | HTTP status and redirect chain from the intended environment | NOT RUN |
| Robots access | Applicable `robots.txt`, meta directive, and response header | NOT RUN |
| Authentication | Confirm public pages are public and private pages remain protected | NOT RUN |
| Page content | Source and rendered page include the primary user-facing content | NOT RUN |
| Navigation | Important routes have usable links with valid destinations | NOT RUN |
| Canonical signals | HTML or header canonical, redirects, internal links, and sitemap agree | NOT RUN |
| Sitemap | Public sitemap is parseable and contains only intended canonical URLs | NOT RUN |
| Structured data | Syntax, visible content match, and current target-platform checks | NOT RUN |
| Mobile and accessibility | Existing responsive, keyboard, and assistive-technology checks | NOT RUN |
| Performance | Named lab or field tool, device, sample, and current metric definitions | NOT RUN |
| Platform diagnostics | Authorized URL inspection or other supported report, with check date | NOT RUN |

Before launch, confirm which checks apply and use the consuming project's supported tooling. Do not treat a staging check, sitemap submission, or validator result as proof that a production URL is indexed or will show an enhanced result.

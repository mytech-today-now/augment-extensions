# Rendering, Performance, and Accessibility

Search engines and people need to reach and understand the page's useful content. Evaluate rendering, performance, mobile behavior, and accessibility for the target implementation and users. Do not turn a metric or a single rendering model into a ranking guarantee.

## Inspect rendering and navigation

- Determine whether content is present in the initial response, added during server rendering, or produced by client-side JavaScript. Verify the actual response and rendered DOM for the target route.
- Ensure important links are real anchors with destinations and important content is available without an interaction that prevents access to the content.
- Check blocked scripts, styles, APIs, authentication, hydration errors, client-side route fallbacks, and response status codes. Where server rendering or pre-rendering is used, preserve the framework's existing route and data contracts.
- Google documents a crawl, render, and index process and has specific JavaScript guidance. Do not assume every engine runs the same renderer or supports the same APIs.

## Improve real user experience

- Test mobile layouts, readable content, navigation, keyboard use, contrast, form labels, and assistive-technology semantics using the consuming project's existing checks.
- Use field data and lab tools appropriately. Follow the target platform's current Core Web Vitals definitions and thresholds, and record the device, sample, and date for any reported metric.
- Reduce avoidable loading delay, interaction delay, layout movement, and intrusive overlays when evidence shows they harm user experience.
- Treat accessibility and performance as user-quality requirements. Do not claim either automatically raises rankings or guarantees search visibility.

## Keep verification in scope

Source checks, rendered-page tests, lab measurements, field reports, and search-platform reports prove different things. Name which one was run. Do not report production, device, browser, or assistive-technology validation unless it was performed.

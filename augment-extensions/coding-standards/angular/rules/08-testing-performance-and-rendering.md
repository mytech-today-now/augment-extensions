# Testing, performance, and rendering

Use this rule when verifying UI behavior, responding to performance concerns, or using server-side rendering and hydration.

## Test behavior at the right boundary

- Test components through rendered outcomes and user interactions where possible. Assert what the user can observe instead of private field names or template implementation details.
- Test services and pure transformations directly when that gives a smaller, clearer contract test. Cover runtime decoding, error mapping, concurrency, and state transitions.
- Use the test runner and environment already selected by the project. Angular applications may use different supported runners; do not assume a specific runner or add one for a guidance example.
- Use Angular's test utilities and controlled HTTP testing facilities where configured. Keep time, randomness, network, and browser APIs deterministic in unit tests.
- Add an integration or end-to-end check for critical navigation, authorization flows, rendering, and cross-component behavior that unit tests cannot establish.

Verify loading, success, empty, error, keyboard, and cleanup behavior. A passing unit test does not prove accessibility, browser support, SSR behavior, or production performance.

Assert an accessible interaction through the user's visible control and result:

For projects that already use role-based testing utilities:

```ts
const search = screen.getByRole('searchbox', { name: 'Search catalog' });
await user.type(search, 'angular');
expect(await screen.findByText('Angular guides')).toBeVisible();
```

## Measure before optimizing

- Profile the real route or interaction before adding memoization, manual change detection, caching, or a state library.
- Reduce unnecessary work by using stable list identities, focused component boundaries, lazy routes, and bounded data. Confirm whether the bottleneck is scripting, rendering, network, or bundle size.
- Keep computed values and pipes pure. Avoid allocating large collections or running expensive transformations in repeatedly evaluated template expressions.
- Use the change-detection strategy and zoneless configuration supported by the pinned Angular version and project. Do not combine configuration changes with unrelated feature work.
- Re-measure in a production-like build and realistic browser conditions. Record the baseline and the workload used for comparison.

Common failures include optimizing a synthetic microbenchmark, caching data without invalidation, and replacing understandable code with manual change detection before identifying the cause.

## Make SSR and hydration deterministic

- Use SSR only when it serves the product's delivery, rendering, or discovery needs. Verify that the server and client use compatible configuration and data.
- Keep the DOM structure rendered on the server consistent with the client render. Avoid time, random, browser-only, or client-only conditionals that produce different initial trees.
- Avoid direct DOM mutation before or during hydration. Third-party scripts and widgets must not rewrite server-rendered Angular-owned markup.
- Keep SSR request state isolated per request. Do not store user-specific data in process-wide singletons or caches without a safe isolation policy.
- Treat `ngSkipHydration` as a targeted compatibility escape hatch, not a blanket fix for DOM mismatch. Find and remove the cause when possible.

Verify the production server and browser build together. Inspect hydration diagnostics and console errors, test representative routes, and confirm that server rendering does not expose data across users.

## Review accessibility and production evidence

Run the project's build and test commands, inspect the production bundle where performance matters, and manually exercise keyboard and assistive-technology paths for important workflows. Automated checks support the review but do not replace user-centered accessibility verification.

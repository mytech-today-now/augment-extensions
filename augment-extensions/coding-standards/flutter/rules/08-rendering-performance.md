# Rendering Performance

Measure before optimizing. Rebuilds are a normal part of Flutter's declarative model, and a rebuild is not automatically a performance defect. Use profile-mode builds on representative target hardware and inspect frame timelines, widget rebuilds, CPU, memory, and image usage with Flutter DevTools. Confirm a user-visible problem and repeat measurements after a change.

For large collections, use lazy builders such as `ListView.builder` or the matching sliver builders so offscreen rows are not all constructed at startup. Supply stable keys when state belongs to logical items that can move. Avoid expensive sorting, parsing, file reads, synchronous database work, or unbounded image decoding inside `build` or a frame callback.

Keep rebuild scopes no larger than needed when profiling shows that broad state changes cause work. Use `const` subtrees, extracted widgets, `ListenableBuilder`, `AnimatedBuilder`, or the project's existing state selectors where they reduce actual work. Avoid adding memoization or custom render objects without measured evidence and a testable reason.

Constrain images to their display size when appropriate, reuse cached resources intentionally, and release image or animation resources according to their ownership APIs. Test low-memory and lower-performance target devices where those are in scope.

Use Flutter's [performance best practices](https://docs.flutter.dev/perf/best-practices), [DevTools performance view](https://docs.flutter.dev/tools/devtools), and [profile build mode](https://docs.flutter.dev/testing/build-modes) as measurement tools. Keep target refresh rates, platform composition, rendering backend, and browser behavior in mind rather than treating one frame budget as a universal guarantee.

# Testing and CI

Choose the test level that observes the behavior under review:

- Unit tests cover pure validation, mapping, and business logic without rendering widgets or relying on network and disk.
- Widget tests verify visible states, interactions, semantics, layout constraints, and lifecycle behavior in a controlled Flutter test environment.
- Integration tests cover important end-to-end flows on a target device or emulator. They do not automatically exercise native permission dialogs or every system UI boundary.
- Golden tests protect a deliberate visual contract. Keep the renderer, fonts, locale, platform, scale, and golden-update process controlled. Review changed images rather than auto-accepting them.

Use fakes for deterministic app-owned services and isolate external dependencies at boundaries. Reset state, platform channels, clock, locale, and storage between tests. Avoid live network, device state, wall-clock sleeps, real user accounts, and shared mutable fixtures unless the test specifically validates that integration. Assert outcomes users observe, not private widget tree details that can change without affecting behavior.

Test loading, empty, success, validation, error, retry, and cancellation states that the feature can reach. Include small and large layouts, text scaling, keyboard insets, screen reader semantics, navigation, and target-specific plugin behavior when relevant. Golden and screenshot results can vary across operating systems, fonts, GPU backends, and SDK versions; pin the CI environment and review those differences.

Run the project's declared formatter, analyzer, unit and widget tests, and platform build checks. Keep CI's Flutter channel, Dart SDK, OS images, and native toolchains aligned with the supported matrix. Do not claim a platform is supported because it compiles on another target. Follow Flutter's [testing overview](https://docs.flutter.dev/testing/overview), [integration testing guidance](https://docs.flutter.dev/cookbook/testing/integration/introduction), and [accessibility testing guidance](https://docs.flutter.dev/ui/accessibility/accessibility-testing).

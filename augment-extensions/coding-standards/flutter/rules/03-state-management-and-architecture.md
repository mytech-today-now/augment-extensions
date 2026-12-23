# State Management and Architecture

Keep state with the narrowest owner that can correctly maintain it. Use a widget's `State` for short-lived presentation state such as an open panel or selected tab. Share state through an existing application-level mechanism when multiple features need the same source of truth. Avoid storing values that can be derived reliably from other state.

Flutter does not require one state-management package. Keep the project-selected approach and evaluate new packages against supported SDKs, maintenance, testability, lifecycle behavior, and migration cost. Core options such as `setState`, inherited dependencies, `ValueListenable`, and `Stream` can be enough for small or localized state. A package can help when it solves an observed coordination problem; do not add one solely because an example uses it.

Separate rendering and interaction from data access when that makes behavior easier to test or reuse. A small app may keep a feature's state and request logic together. As complexity grows, use explicit boundaries for views, state holders, repositories, and services as useful. Flutter's [architecture guide](https://docs.flutter.dev/app-architecture/guide) describes views, view models, repositories, and services as guidance, not a mandatory directory tree.

Give each layer a clear contract:

- A view renders state and forwards user intent. It should not own unrelated persistence or transport details.
- A repository can own the source of truth, caching, and merging of data sources when the feature requires that boundary.
- A service wraps an external system such as a network endpoint, local database, or platform API. Keep protocol-specific behavior behind a testable interface.
- Add a domain or use-case layer only when it removes repeated or complex business rules. Avoid boilerplate layers that merely forward calls.

Use dependency injection in the form already established by the project. Pass dependencies explicitly when it improves clarity and test isolation; do not introduce a service locator or global singleton without a real lifecycle and ownership decision. See Flutter's [architecture recommendations](https://docs.flutter.dev/app-architecture/recommendations) and adapt them to project scale.

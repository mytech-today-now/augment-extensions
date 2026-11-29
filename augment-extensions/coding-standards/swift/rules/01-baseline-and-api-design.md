# Baseline and API Design

Apply these recommendations when introducing Swift files, public APIs, targets, protocols, or dependencies.

## Establish the actual baseline

1. Read the selected compiler (`swift --version` when available), `Package.swift`, target language settings, enabled features, deployment targets, and CI matrix. For Xcode projects, inspect target build settings and schemes as well.
2. Distinguish the compiler release from the Swift language mode and the package's `swift-tools-version`. A tools-version change can change manifest APIs and default language mode. Keep such changes intentional and tested.
3. Check language features against the oldest supported compiler and mode; check library APIs against the supported SDK/runtime and deployment targets. Conditional compilation and runtime availability solve different problems.
4. Use released, supported features for the project. Do not enable previews, macros, plugins, upcoming-feature flags, or experimental ownership/concurrency features merely because a current example uses them.

```swift
// SwiftPM manifest header for a package that deliberately selects these tools.
// swift-tools-version: 6.0
```

This header is a baseline example, not an instruction to upgrade a package. SwiftPM uses `Sources/<Target>` and `Tests/<TestTarget>` conventions; respect explicit target paths already configured in the manifest. Declare target dependencies and products deliberately. Keep executables, reusable library APIs, tests, generated sources, and platform adapters in the existing project boundaries. Avoid extra targets for tiny helpers without a dependency or build benefit.

## Design at the call site

- Follow the [Swift API Design Guidelines](https://www.swift.org/documentation/api-design-guidelines/). Use UpperCamelCase for types and protocols and lowerCamelCase for values, methods, and enum cases. Prefer domain terms over abbreviations and redundant type words.
- Make argument labels read naturally and distinguish similar operations. Use verb phrases for side effects; make mutating versus returned-copy behavior clear.
- Start with the narrowest useful access: `private` for implementation, `fileprivate` for a real file boundary, and internal for target-level use. Choose `package` only where the supported toolchain and actual package boundary justify it. Expose `public` deliberately; use `open` only for a supported subclassing/overriding contract.
- Document public invariants, units, failure behavior, isolation, cancellation, and complexity when significant. Avoid publishing mutable stored properties that bypass validation.

```swift
struct SearchWindow {
    let limit: Int

    init?(limit: Int) {
        guard (1...100).contains(limit) else { return nil }
        self.limit = limit
    }
}
```

Use `SearchWindow(limit: 20)` rather than an unlabeled integer whose meaning is unclear. A failable initializer is appropriate here because callers need only know whether validation succeeded; use a throwing initializer if they need a reason.

## Keep abstractions earned

- Prefer concrete types until multiple uses need shared behavior. Define small protocols around a coherent capability, with associated types and constraints only when useful.
- Use generics to preserve relationships between types. Use opaque results (`some`) when callers should retain a specific hidden type, and existentials (`any` in modes that support that spelling) when runtime heterogeneity is required. They have different semantics and costs.
- Check supported syntax before adopting newer generic, existential, or ownership features. Avoid `Any`, downcasts, and type erasure when a typed boundary works.
- Keep protocol extensions unsurprising: a method needed for conformer-specific dispatch belongs in the protocol's requirements. Test behavior through the actual generic or existential call site.
- Prefer composition to inheritance unless identity, framework integration, or a real substitution contract requires a class hierarchy. Mark classes `final` when subclassing is not part of the design.

Source facts: [Swift language reference](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/), [SwiftPM reference](https://docs.swift.org/package-manager/PackageDescription/PackageDescription.html). The project's architecture remains authoritative.

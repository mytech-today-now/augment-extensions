# Ownership and Boundaries

Apply this guidance to reference lifetimes, stored closures, resources, and platform interfaces.

## Review the ownership graph

1. Identify which object owns each reference and escaping closure. ARC manages strong references to class instances; it does not detect strong-reference cycles or close arbitrary resources at the moment the program needs them closed.
2. Prefer one clear owner. Use weak references for relationships that must not prolong another object's lifetime, with explicit behavior if that object disappears. Use `unowned` only when the lifetime guarantee is proved; access after deallocation can trap.
3. For a stored escaping closure that refers to its owner, examine the whole cycle before choosing a capture list. Do not add `[weak self]` to every closure automatically. A finite operation may deliberately keep its owner alive.
4. An unwrapped strong `self` can stay alive across suspension. A weak capture alone does not fix a long-lived task stored by that same object. Give subscriptions, streams, callbacks, and unstructured tasks an explicit stopping/lifetime policy.

```swift
final class Observer {
    var onChange: (() -> Void)?

    func start() {
        onChange = { [weak self] in
            self?.refresh()
        }
    }

    private func refresh() {}
}
```

Here the object stores the closure, and the weak capture breaks that specific cycle. If `refresh` must always happen, a disappearing owner needs a different ownership contract instead of silent omission.

## Handle non-ARC lifetimes explicitly

- Use `defer` for synchronous cleanup after successful acquisition; it runs when the scope exits, including on a throw. Do not rely on the exact timing of `deinit` for transactional commits or externally visible correctness.
- Follow the API's rules for files, sockets, locks, and foreign handles. ARC does not automatically balance every acquire/release pair. Asynchronous cleanup needs an explicit awaited boundary; it cannot simply be placed inside a synchronous `defer`.
- Keep unsafe pointers, buffer access, and C interoperability in small reviewed adapters. Respect buffer lifetimes, binding, alignment, and ownership rules. Never let a pointer from a temporary scoped access escape its permitted lifetime.
- Check nullability, error conventions, and retained/unretained ownership at foreign interfaces. Do not use unsafe bit casts or unchecked sendability to suppress an unexplained diagnostic.

## Keep platform advice conditional

- General Swift: separate portable domain logic from OS adapters where useful. Check the installed target's standard library, Foundation, system interfaces, and package dependencies rather than assuming Darwin behavior on Linux or Windows.
- Apple-specific: SwiftUI, UIKit, and AppKit have their own lifecycle and isolation contracts. Use `@MainActor` for UI-owned state when required by those contracts. Do not put every reusable model on the main actor solely because one client has a UI.
- Apple-specific: use SDK availability declarations and runtime checks for APIs newer than the deployment target. `#if canImport(...)` checks module importability, not the runtime availability of every API inside that module.
- Apple-specific: review observer tokens, delegates, timers, view models, and task handles for cycles and termination. Follow framework annotations and documentation for the selected SDK.

Source facts: [Automatic Reference Counting](https://docs.swift.org/swift-book/documentation/the-swift-programming-language/automaticreferencecounting/) and the language reference's memory-safety and availability sections. These ownership recommendations do not replace a foreign API's resource contract.

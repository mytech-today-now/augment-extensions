# Swift Examples

These are two independent executables. Each contains its own `@main` entry point; compile each separately. They require Swift 6.0 or later, Swift 6 language mode, the standard library, and a working concurrency runtime for the selected host. No Foundation, Apple framework, third-party package, network access, or secrets are required. Use the compiler's ordinary nonisolated default with no upcoming-feature flags. These examples do not set a minimum Swift version for the consuming project.

From the repository root, with an already installed suitable toolchain:

```bash
swiftc --version
swiftc -swift-version 6 -parse-as-library augment-extensions/coding-standards/swift/examples/ValidatedQuantity.swift -o /tmp/swift-quantity
/tmp/swift-quantity
swiftc -swift-version 6 -parse-as-library augment-extensions/coding-standards/swift/examples/Inventory.swift -o /tmp/swift-inventory
/tmp/swift-inventory
```

Those output paths are for a POSIX shell. In Windows PowerShell, first create an external output directory, then compile and run each file:

```powershell
New-Item -ItemType Directory -Force -Path test-artifacts/swift-examples
swiftc --version
swiftc -swift-version 6 -parse-as-library augment-extensions/coding-standards/swift/examples/ValidatedQuantity.swift -o test-artifacts/swift-examples/quantity.exe
& ./test-artifacts/swift-examples/quantity.exe
swiftc -swift-version 6 -parse-as-library augment-extensions/coding-standards/swift/examples/Inventory.swift -o test-artifacts/swift-examples/inventory.exe
& ./test-artifacts/swift-examples/inventory.exe
```

Output and exit status:

- `ValidatedQuantity.swift`: prints `quantity checks passed`, exits successfully; thrown verification failures produce an unsuccessful executable exit. Checks accepted limits, rejected construction, overflow, and independent value copies without force operations.
- `Inventory.swift`: prints `inventory checks passed`, exits successfully. Checks structured concurrent reservations, insufficient stock, invalid quantities, and cancellation before mutation. Cancelling a task group before adding a child makes the cancellation check deterministic; no sleeps or scheduler-order assumptions are used.

The inventory method performs no suspension during its read-check-write segment. This is an in-memory demonstration, not a transaction across external services. Cancellation arriving after the final check may still allow a commit. Production operations need their own effect and lifetime contracts. The example checks only cancellation before mutation, not resource cleanup during a suspended external operation.

Run examples only by an explicit compiler/executable command. Augx search, show, browsing, linking, and unlinking only read or manage guidance. If Swift is unavailable, record compilation/execution as NOT RUN. Static inspection and Augx tests do not establish compiler or runtime compatibility.

# 06. Classes and state ownership

## Choose value or handle semantics intentionally

MATLAB classes are value classes by default. Assigning or passing a value object gives the caller an independent value. Classes derived from handle share one underlying object across copied handles, so mutations can be visible through every reference.

Use a value class when an instance represents data that should behave like a value and callers should receive changes through an output. Use a handle class when identity and shared mutable state are necessary, such as for a managed resource or coordinated object. Make mutation visible in method names and documentation. Avoid handle semantics only to avoid returning an updated object.

## Keep lifecycle and access rules explicit

Use property and method access control to protect invariants. Validate properties at construction or mutation boundaries. Keep constructor side effects small and predictable. For resources with cleanup or invalidation requirements, specify who owns the resource, who closes it, and what happens after failure.

Prefer composition and plain functions when they communicate the contract more directly. Class folders, package folders, inheritance, events, and listeners are design choices for a consumer, not requirements of this module.

```matlab
firstValue = valueObject;
secondValue = firstValue; % Independent value
firstHandle = handleObject;
secondHandle = firstHandle; % Shared object reference
```

## Sources

- [Comparison of handle and value classes](../sources.md#classes-and-optional-compute-products)

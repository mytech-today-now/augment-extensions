# Testing TypeScript Contracts and Runtime Behavior

A type check and a runtime test answer different questions. Type tests check what the compiler accepts. Runtime tests check behavior for values and conditions that actually execute. Neither replaces the other.

## Contents

- [Type-level contract checks](#type-level-contract-checks)
- [Runtime behavior tests](#runtime-behavior-tests)
- [Public package checks](#public-package-checks)
- [Test organization](#test-organization)

## Type-level contract checks

Run the project's pinned compiler against the same configuration used by production. For a library, check its declaration output and a consumer fixture when public types are part of the contract.

Use @ts-expect-error to make a negative example fail if the compiler stops reporting an error. Put it immediately before the line expected to fail, and keep each expectation narrow.

```ts
type SearchOptions = { query: string; limit?: number };

const valid: SearchOptions = { query: "typescript", limit: 10 };

// @ts-expect-error limit must be a number
const invalid: SearchOptions = { query: "typescript", limit: "many" };
```

Do not use @ts-ignore for type tests because it can silently hide a now-valid line. Avoid asserting the exact compiler wording: diagnostic messages can change between compiler versions. For reusable type utilities, include positive examples and a small number of meaningful negative cases.

A passing type test proves only a static assignability result under that compiler and configuration. It does not validate JSON, network responses, database rows, or JavaScript callers.

## Runtime behavior tests

Test runtime checks directly with valid and invalid values. Include boundary values such as empty strings, zero, missing keys, explicit undefined, null, malformed JSON, unexpected discriminants, and out-of-range numbers when relevant to the contract.

Test asynchronous success and rejection separately. Verify that rejections are caught, translated, or propagated as the API promises. Avoid tests that merely assert a mocked method was called when the observable behavior is the contract.

Use the test runner and assertion library already adopted by the project. Vitest, Jest, Node's test runner, and other choices are not module requirements.

## Public package checks

For a published library, test the built package from a consumer fixture. Resolve the documented package entry points under each supported runtime or bundler mode. Check both JavaScript output and declarations; an internal source import can succeed while the published exports map is incomplete.

Pin the compiler used by CI and report it in upgrade evidence. When supporting a range of TypeScript versions, check the oldest supported compiler for syntax and declaration compatibility as well as the current chosen version. Do not claim compiler coverage for versions that were not run.

## Test organization

Prefer behavior-focused unit tests for parsers and pure transformations, integration tests for real module boundaries, and end-to-end tests only for behavior that depends on the full running system. Keep test setup project-specific. Mock external services at their boundary, but retain tests for the actual runtime validation and error translation.

Keep test files out of published package exports unless consumers are meant to use them. See [Compiler and Package Tooling](tooling.md) for project references, declaration output, and module resolution.

## References

- [TypeScript Compiler Options](https://www.typescriptlang.org/docs/handbook/compiler-options.html)
- [TSConfig Reference](https://www.typescriptlang.org/tsconfig/)
- [Publishing Declaration Files](https://www.typescriptlang.org/docs/handbook/declaration-files/publishing.html)

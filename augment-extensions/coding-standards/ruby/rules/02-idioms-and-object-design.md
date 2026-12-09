# Idioms and object design

## Write explicit, small methods

Use method names that communicate the returned value or action. Keep each method focused enough to reason about its inputs, side effects, and failure behavior. Prefer guard clauses when they make invalid states and early returns easier to see, but do not compress a multi-step decision into clever modifier syntax.

Use keyword arguments for options and parameters that would otherwise be ambiguous at call sites:

```ruby
def export_report(records, destination:, include_archived: false)
  # ...
end

export_report(records, destination: "reports/current.json")
```

For public APIs, preserve the existing distinction between positional and keyword arguments. Ruby 3 separated these argument forms more strictly than older Ruby versions. When supporting a range that includes older versions, test the actual call forms rather than relying on implicit conversions.

Avoid a positional boolean where two named operations or an explicit keyword make intent clearer. Give defaults that are immutable or create a new object per call. Do not use a mutable Array or Hash as shared default state.

## Choose classes, modules, and visibility deliberately

Use a class when instances need identity, lifecycle, or coordinated state. Use a module to define a namespace or shared behavior. Prefer composition when an object needs a collaborator with a smaller contract. Mixins should represent a cohesive capability and should not hide important dependencies.

Keep state private and expose the smallest useful interface. Use readers for stable observations, writers only when mutation is part of the contract, and methods for transitions that enforce invariants. Avoid public access to a mutable internal collection.

Use private methods for implementation details. Protected visibility is useful only when subclasses or related instances need access under a documented contract. Do not create deep inheritance trees for code reuse; a small object collaborator is often easier to replace and test.

When behavior depends on an optional collaborator, use explicit constructor injection:

```ruby
class ReceiptSender
  def initialize(delivery:)
    @delivery = delivery
  end

  def send(receipt)
    @delivery.deliver(receipt)
  end
end
```

The dependency remains visible at construction, and tests can supply a focused fake without a global stub.

## Use duck typing as a documented contract

Ruby code often relies on an object responding to the messages it needs rather than checking its concrete class. This is useful when the expected behavior is small and clear. Document the required methods or protocol at public boundaries, and raise an informative error when an invalid value would otherwise fail far from its source.

Do not call respond_to? before every method call. Prefer normal dispatch for a known contract. Use explicit validation for untrusted data, user input, public APIs, and configuration where failure needs to be controlled.

Avoid generic object-shaped hashes when a small value object would make invariants easier to maintain. For simple records, Struct or Data may help, depending on the supported Ruby baseline. Data was introduced in Ruby 3.2 and prevents member reassignment, but nested values can still be mutable. A frozen wrapper is not deep immutability.

## Limit metaprogramming

Use reflection or dynamic method definition only when it removes meaningful repetition without making control flow hard to find. Prefer ordinary methods and data tables for a small, known set of cases. Keep generated methods discoverable and test their names, visibility, and behavior.

Avoid eval for dispatch, configuration, or parsing. Do not reopen core classes or widely used dependencies to add application behavior. Global monkey patches change behavior across the process and make interactions depend on load order. Prefer a wrapper, refinement with a narrowly controlled use, or an explicit helper.

Dynamic constant lookup, method lookup, and instance-variable access should not be used to turn unchecked external strings into executable behavior. Map external values through an explicit allowlist.

## Preserve useful object contracts

Implement equality and hashing consistently when objects are used as keys or compared by value. Do not expose a mutable object that silently changes equality after insertion into a Hash or Set. Document whether an object is mutable, immutable by convention, or safe for concurrent sharing.

Avoid implementing broad coercion protocols such as to_s, to_str, to_ary, and to_hash unless callers need them. Each conversion changes how Ruby treats the object in unrelated contexts. Prefer a named conversion method when its semantics are domain-specific.

## Review checklist

- Are inputs and side effects visible at the call site?
- Does each class or module own a clear behavior?
- Is duck typing based on a small, documented protocol?
- Does metaprogramming solve a real repetition problem?
- Are mutable values and equality behavior clear to callers?

# Collections and resource lifecycle

## Use Enumerable operations that state intent

Use each for side effects, map when producing a transformed collection, select or filter when retaining matches, and find when only the first match is needed. Prefer the operation that communicates the result over a manual index loop. Keep transformation chains readable and name intermediate values when a pipeline has several decisions.

Enumerable methods usually return a new collection, but they do not make contained objects immutable. Use lazy enumeration when the input is large or unbounded and the consumer can stop early. Do not add lazy chains to small data sets without a measurable need.

Use each_with_object for a clear accumulator. Avoid reduce when the operation is not naturally a fold or when its accumulator makes the result hard to understand. A default value for a Hash can be useful, but a mutable default object may be shared across missing keys. Prefer fetch for required keys and a block default when a fresh value is needed.

## Make mutation ownership clear

Choose mutable state only when there is a clear owner and a useful update boundary. Prefer returning a new collection for transformations, especially when values cross an API boundary or are shared between components. Avoid modifying an Array or Hash supplied by a caller unless mutation is part of the documented contract.

Use dup or an explicit copy when an API needs an independent collection. Be clear that dup and freeze are shallow: nested objects retain their own mutability. Deep copying can be expensive and may not preserve object semantics, so define the desired behavior rather than assuming a generic deep-freeze or serialization trick.

Do not mutate a collection while an unclear traversal depends on its shape. Build the result separately or use a purpose-built operation. For shared caches, define expiration, ownership, synchronization, and memory limits.

## Pass behavior with blocks

Blocks are a natural way to express iteration and scoped operations. Yield to a block when callers need a small variation in a focused algorithm. Return an Enumerator when a method is useful both with and without a block:

```ruby
def each_valid_record(records)
  return enum_for(__method__, records) unless block_given?

  records.each do |record|
    yield record if record.valid?
  end
end
```

Avoid retaining a block or Proc beyond its natural scope unless that lifetime is intentional. Document whether a callback may run synchronously, more than once, or from another thread. Do not use non-local returns from captured blocks in long-lived callback systems.

## Scope resource ownership

Prefer APIs that accept a block and close or release the resource when the block exits. Ruby's File.open, File.foreach, and many standard-library APIs support block-based lifecycle management. If an API returns a resource that the caller must close, document ownership and use ensure around cleanup.

```ruby
line_count = 0
File.foreach(path, mode: "r:utf-8") do |_line|
  line_count += 1
end
```

For multiple resources, nest block APIs or use a small helper that guarantees cleanup if later acquisition fails. Ensure cleanup is safe when an earlier operation raises. Do not rely on garbage collection timing to close files, sockets, locks, or temporary resources.

Use Tempfile or a project-approved temporary directory for temporary files. Avoid predictable names in shared directories. Set permissions deliberately for files that contain sensitive data, and remove them in ensure when the chosen API does not manage cleanup automatically.

## Be careful with text and encodings

Ruby strings carry an encoding. Decide how external bytes are decoded and what happens when input is invalid. Do not silently transcode or replace invalid bytes if that changes identifiers, signatures, or security decisions. Keep binary data separate from text and state encodings at file or network boundaries.

## Review checklist

- Does the selected collection method match the intended result or side effect?
- Is mutation ownership explicit?
- Are lazy enumeration and caching justified by data size or reuse?
- Does a block-based API guarantee cleanup on success and failure?
- Are nested mutability and text encodings accounted for?

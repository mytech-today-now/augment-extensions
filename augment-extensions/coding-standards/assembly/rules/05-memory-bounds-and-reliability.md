# Memory Bounds and Reliability

## Make valid ranges explicit

Assembly instructions do not carry a buffer length or automatically check a pointer. Document every pointer together with the number of bytes or elements the routine may access. State whether a zero length permits a null pointer, whether source and destination may overlap, and who owns the memory.

Check zero length before the first access. For loops, make the access condition depend on the remaining count, not only on a pointer comparison. For indexed addressing, prove that index times element size plus base offset cannot overflow and stays within the valid object.

Good: a function contract says it reads exactly `count` values and a loop stops before reading when `count` is zero.

Bad: a function trusts a sentinel in memory when the caller supplied only a fixed-size buffer and no sentinel contract.

## Prevent integer and pointer wraparound

Before computing a byte count from `count * element_size`, detect multiplication overflow or enforce a validated upper bound. Before adding an offset to an address, establish that the offset is inside the object and cannot wrap the address arithmetic. Do not treat a non-null pointer as evidence that the entire requested range is mapped or readable.

Define how arithmetic overflow is reported. If a counter can wrap to zero and restart a loop, the code may access memory indefinitely. Use a sufficiently wide counter, checked updates, or a limit that makes wraparound impossible.

## Respect memory ownership and aliasing

State whether a routine mutates its input, whether the destination may overlap the source, and whether writes are visible to another thread. A byte-copy routine with forward string moves is not a general overlapping move operation. Use a correctly specified overlap-safe implementation when callers can pass overlapping ranges.

Do not retain a pointer past its documented lifetime. Do not return the address of a local stack object. Avoid writable global state unless synchronization and ownership are explicit. The CPU's atomicity for a particular access does not by itself provide a complete inter-thread memory-ordering contract.

## Treat alignment as a precondition, not a guess

Document alignment required by the instruction or data type. Do not assume that a pointer aligned for one type is sufficiently aligned for every vector or atomic instruction. If unaligned accesses are permitted by the selected instruction, check their performance and fault behavior on the supported processors.

Stack alignment at an ABI boundary is a separate requirement from alignment of data objects. Follow both independently.

## Test error and boundary behavior

Include zero, one-element, maximum supported, and overflow-boundary cases. For pointer APIs, test the documented null-and-zero behavior where relevant. Keep malformed lengths and invalid pointers out of in-process tests unless a subprocess or fault-isolation harness can contain the expected fault.

Sanitizers usually cannot instrument hand-written loads and stores. A clean C harness or sanitizer run is useful evidence for the surrounding code, but it does not prove that an assembly routine stays within bounds. Review the access instructions and use guard-page or isolated fault tests when bounds are security-critical.

### Validate at the language boundary

Use a higher-level boundary to reject a count that exceeds the known capacity before calling an assembly routine:

```c
if (count > capacity) {
    return false;
}
sum_u64(values, count);
```

The assembly function still documents and relies on its valid-range precondition. This caller check does not validate arbitrary pointers or prove that a claimed range is mapped.

### Range review checklist

1. Define the valid byte or element range and its owner.
2. Check zero length before the first load or store.
3. Check multiplication and addition before forming an address.
4. Specify null-pointer and overlap behavior.
5. Test boundary cases without causing an uncontained memory fault.

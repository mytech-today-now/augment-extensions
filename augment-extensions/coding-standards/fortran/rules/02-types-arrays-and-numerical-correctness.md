# Types, Arrays, and Numerical Correctness

Make representation, shape, ownership, and numerical assumptions visible at procedure boundaries. A source-level kind choice does not by itself define every property of a floating-point calculation.

## Select kinds by requirements

- Do not use `real*8`, `integer*4`, or a numeric kind literal to assume a byte width. These spellings are extensions or processor-dependent assumptions.
- Use a supported named kind from `iso_fortran_env` when a storage size is the actual requirement, such as `real64` or `int32`. Check that the requested kind is supported on each target before relying on it.
- Use `selected_real_kind(precision, range)` when decimal precision and range are the requirement. A negative result indicates that the requested model is unavailable. Treat that result explicitly in project configuration or a compile-time check.
- Use `iso_c_binding` kinds such as `c_int` or `c_double` for C interoperability. Do not assume the default Fortran integer or real corresponds to a C type.
- Use default kinds only when the project API deliberately specifies them and their range and precision are adequate.
- Use inquiry intrinsics such as `precision`, `range`, `epsilon`, `huge`, `tiny`, and `kind` to check model properties. Use the IEEE intrinsic modules only when the required compiler supports the needed IEEE features.

```fortran
use, intrinsic :: iso_fortran_env, only: real64
real(real64) :: pressure
```

The name `real64` is a portable way to request the supported `iso_fortran_env` kind with 64-bit storage. It is not a promise that every processor uses IEEE binary64 semantics for that kind.

## Specify argument shape and intent

- Prefer assumed-shape dummy arrays such as `values(:)` or `matrix(:,:)` for module procedures. Their explicit interface carries rank and shape information.
- Preserve caller bounds when they are part of the contract. Use `lbound`, `ubound`, `size`, and `shape` instead of assuming an array starts at one.
- Use explicit-shape arrays for fixed-size local data. Use assumed-size `(*)` only for a legacy external interface or a documented interoperability boundary.
- Validate related shapes and dimensions before indexing. State whether conformability is required and return an error when the public contract can be violated.
- Do not rely on actual arguments overlapping dummy arguments when one dummy is defined and another is referenced or defined. Fortran argument association restrictions can make such calls invalid and can enable compiler transformations that assume non-aliasing.
- Avoid side effects in expressions. Fortran does not generally promise a useful evaluation order for independent operands.

## Make allocation ownership clear

- Prefer `allocatable` for an object that one scope owns and releases. Use `allocated` only when allocation state genuinely varies.
- Check `stat=` and `errmsg=` when allocation failure is recoverable by the caller. Leave partially updated objects in a documented state on failure.
- Use `move_alloc` to transfer ownership without making a second large copy when its semantics match the API.
- Use pointers only for deliberate aliasing, optional association, interoperable memory, or data structures that require pointer identity. Document the target's lifetime and the owner responsible for deallocation.
- Do not return a pointer to a local target or retain aliases after the owning object can be deallocated or reallocated.
- Document whether an output is allocated by the caller or procedure. Do not silently replace a caller-owned allocation unless that behavior is part of the contract.

## Guard arithmetic and comparisons

- Select integer kinds for the maximum input and intermediate range. Avoid depending on signed integer overflow or wraparound.
- Check for overflow before calculations that can exceed the type range, or use an algorithm whose intermediate range is bounded by the problem contract.
- Consider both intermediate and final values. Scaling, cancellation, accumulation order, and units can affect results even when inputs and outputs fit the selected kind.
- Avoid exact equality tests on computed floating-point values unless the calculation is exact by construction. Define tolerances from the algorithm, scale, conditioning, and required error budget.
- Do not apply one universal tolerance. Compare absolute error near zero and relative or scaled error where magnitude matters, with an explicit treatment of zero, NaN, infinities, and subnormal values when they are in scope.
- Use numerically stable algorithms suited to the problem. Validate them against analytical results, trusted reference data, invariants, and difficult boundary cases.
- Treat reassociation, vectorization, fused operations, and fast-math options as possible changes to numerical results. Inspect the selected compiler's behavior before enabling relaxed floating-point flags.

## Write array code with bounds in mind

Fortran arrays are column-major. The leftmost subscript varies contiguously in memory for an ordinary contiguous array.

- Prefer whole-array and intrinsic operations when they express the full calculation clearly and do not allocate an unexpectedly large temporary.
- In nested loops over a contiguous rank-two array, make the leftmost index the inner loop when measurement and algorithm dependencies permit.
- Check lower bounds and array sections before mixing arrays. A section can be noncontiguous even when its parent is contiguous.
- Use `contiguous` only when the procedure requires that property and the caller can satisfy it. Otherwise allow strided arguments or copy deliberately at a boundary.
- Test zero-sized arrays and non-unit lower bounds when the API permits them.

## Review numerical reproducibility

- State the required reproducibility level: same run, same compiler and hardware, or across toolchains and platforms.
- Parallel reductions and reordered floating-point expressions can produce small differences due to operation order. Use deterministic reduction strategies when bitwise reproducibility is a requirement.
- Keep random seeds, units, precision, and compiler flags explicit in scientific workflows when they affect interpretation or repeatability.
- Do not claim bitwise portability from standard-conforming source alone. Validate the project's numerical error budget on its supported environments.

# Language Baseline and Organization

Choose source form and language features from the consuming project's declared compiler baseline. Fortran has evolved across published standards, and vendor support can differ by compiler release.

## Inspect the project before choosing syntax

- Check compiler versions, standard flags, source extensions, build scripts, generated code, and CI configurations before editing a file.
- Use the project's selected language standard even when a newer standard is available. Do not add a feature only because one local compiler accepts it as an extension.
- Treat compiler flags as vendor-specific unless the compiler documentation says otherwise. Confirm that the same options and features work on every supported compiler.
- Record a missing or unclear baseline as a project question. Use the oldest documented supported standard until maintainers decide otherwise.

## Match the source form

Fortran supports free-form and fixed-form source. File extensions such as `.f`, `.for`, and `.f90` are common compiler conventions, but build options can select or override the source form.

- Follow the source form already used by the project and check its compiler flags.
- Prefer free form for new code when the project has no fixed-form compatibility requirement. Use indentation and continuation consistently.
- Keep fixed-form source only where an existing interface, generated source, or compiler configuration requires it. Do not convert a legacy file without checking its callers and build rules.
- Avoid relying on a compiler's extended line length unless the project sets and tests that option.

## Organize program units around explicit interfaces

Put reusable procedures in modules. A call to a module procedure has an explicit interface visible to the caller, which lets the compiler check argument rank, type, kind, and attributes.

```fortran
module vector_operations
  use, intrinsic :: iso_fortran_env, only: real64
  implicit none
  private

  public :: add_offset

contains

  subroutine add_offset(input, offset, output)
    real(real64), intent(in) :: input(:)
    real(real64), intent(in) :: offset
    real(real64), intent(out) :: output(:)

    output = input + offset
  end subroutine add_offset

end module vector_operations
```

- Give each public procedure a documented argument contract, including shape, units, valid ranges, ownership, and error behavior.
- Use submodules when a project benefits from separating a stable module interface from procedure implementation. They require compiler support for the selected standard.
- Keep `program`, `module`, `submodule`, `subroutine`, `function`, and `block data` scopes easy to identify. Name closing statements where it improves readability.
- Give an external procedure an explicit interface at each caller or move it behind a module interface. Use `external` declarations when needed to distinguish external procedures from variables or intrinsics.
- Avoid relying on implicit interfaces for procedures with nontrivial arguments, optional arguments, assumed-shape arrays, polymorphism, or nondefault kinds.

## Make declarations explicit

- Put `implicit none` in every scoping unit that declares or uses names, including contained procedures and external program units.
- For a Fortran 2018 baseline, consider `implicit none (type, external)` so undeclared external procedure references are diagnosed as well. Check compiler support before applying it across a multi-compiler project.
- For older baselines, use `implicit none` and explicit procedure interfaces and `external` declarations as required by the code.
- State `intent(in)`, `intent(out)`, or `intent(inout)` on procedure dummy arguments. If a dummy is intentionally unmodified, use `intent(in)`.
- Use `private` by default in modules. List supported types, constants, generic interfaces, and procedures as `public` so the API is deliberate.
- Import only names that a scope uses with `use, only:`. Use `intrinsic` on intrinsic module imports where it clarifies the source.

```fortran
use, intrinsic :: iso_fortran_env, only: error_unit, real64
use geometry, only: point_t, distance
```

## Keep names and state predictable

Fortran identifiers are case-insensitive. Adopt one readable style for the project; lowercase `snake_case` is a common convention, not a language requirement.

- Use names that communicate physical quantities, units, dimensions, and procedure actions. Use consistent suffixes or comments for units where names alone are insufficient.
- Avoid short single-letter names outside mathematical indices or established notation. Keep loop indices local to their loops where practical.
- Prefer local variables, passed arguments, and returned results over mutable module variables. Module variables are shared state with initialization, reentrancy, test isolation, and parallel-use consequences.
- Use `parameter` for immutable named constants. Use `save` only when persistence across procedure calls is intentional and documented.
- Keep I/O, environment access, and global configuration at application boundaries. A numerical library procedure should receive these values explicitly when they affect its result.

## Avoid common weak patterns

```fortran
! Discouraged: implicit names, unclear visibility, and a public module variable.
module computation
  real :: scale
contains
  subroutine run(data)
    real :: data(*)
    scale = 2.0
    data(1) = data(1) * scale
  end subroutine
end module
```

Prefer module procedures with explicit imports, intent, rank, kind, and access control. Retain assumed-size arrays only when required by a legacy interface or a deliberately specified ABI.

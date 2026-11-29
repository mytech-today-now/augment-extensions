# Reliability, Errors, and I/O

Validate assumptions at public boundaries, report failures to the caller, and close resources on every path. Reusable library procedures should not terminate the program that calls them.

## Validate inputs and initialize state

- Check dimensions, bounds, units, enumerated values, and other preconditions before using them in array references or allocation sizes.
- Initialize every variable before reading it. Do not rely on an uninitialized value or on a compiler's debug behavior.
- Decide what outputs contain when an operation fails. Initialize them to a safe documented state or leave them undefined only when the API says so.
- Prefer small validation procedures for repeated domain rules, but keep the error contract visible to callers.
- Validate input data at its boundary. Internal procedures may rely on invariants established by their caller when those invariants are documented and enforced.

## Report recoverable failures through the API

For a library procedure, return a status, a result type, or a project-standard error object. Include a useful message when the caller needs context. Do not use `stop` or `error stop` to report an ordinary invalid argument, failed allocation, or failed file operation from reusable code.

```fortran
subroutine normalize(values, status, message)
  use, intrinsic :: iso_fortran_env, only: real64
  implicit none
  real(real64), intent(inout) :: values(:)
  integer, intent(out) :: status
  character(len=*), intent(out) :: message
  real(real64) :: scale

  status = 0
  message = ''
  if (size(values) == 0) then
    status = 1
    message = 'values must not be empty'
    return
  end if
  scale = maxval(abs(values))
  if (scale == 0.0_real64) then
    status = 2
    message = 'values must contain a nonzero element'
    return
  end if
  values = values / scale
end subroutine normalize
```

This snippet scales values to avoid an unnecessarily large intermediate. A real numerical API still needs an explicit policy for non-finite inputs and its expected output range.

- Keep process termination at the executable boundary. A command-line program can translate a returned error into a diagnostic and nonzero termination status.
- Preserve the original failure when cleanup also fails. Report cleanup details without replacing the primary cause.
- Avoid silent fallback values unless the API defines them as meaningful results.

## Check dynamic allocation

When failure can be reported and recovered, check allocation status and message. Release any resources acquired before returning an error.

```fortran
integer :: alloc_status
character(len=256) :: alloc_message
real, allocatable :: work(:)

allocate(work(n), stat=alloc_status, errmsg=alloc_message)
if (alloc_status /= 0) then
  status = alloc_status
  message = trim(alloc_message)
  return
end if
```

Use a kind selected for the numerical contract rather than the default `real` in production code. The short declaration above highlights status handling only.

## Make file operations explicit and checked

For a Fortran 2008 baseline, use `newunit=` rather than a process-wide magic unit number. Check `iostat=` after operations that can fail and include `iomsg=` when a caller or user needs the processor's diagnostic.

```fortran
use, intrinsic :: iso_fortran_env, only: iostat_end
integer :: unit_number, io_status
character(len=512) :: io_message

open(newunit=unit_number, file=path, status='old', action='read', &
     iostat=io_status, iomsg=io_message)
if (io_status /= 0) then
  status = io_status
  message = trim(io_message)
  return
end if

do
  read(unit_number, *, iostat=io_status, iomsg=io_message) value
  if (io_status == iostat_end) exit
  if (io_status /= 0) then
    close(unit_number)
    status = io_status
    message = trim(io_message)
    return
  end if
  ! Process value here.
end do

close(unit_number, iostat=io_status, iomsg=io_message)
if (io_status /= 0) then
  status = io_status
  message = trim(io_message)
  return
end if
```

- Use `status=`, `action=`, `form=`, and `access=` to state file intent. Select `old`, `new`, `replace`, or `scratch` based on the required behavior; do not leave destructive behavior implicit.
- Treat `iostat_end` as end-of-file only when the operation is a read. Report other nonzero status values as errors.
- Check `open`, `read`, `write`, `rewind`, `backspace`, and `close` status where failure matters. An `iomsg` is meaningful on error, so do not report it as a successful-operation result.
- Close an opened unit on every exit path. Use a small helper or one cleanup section when several error branches would otherwise duplicate cleanup.
- Do not assume a hard-coded unit number is unused. For a baseline that predates `newunit=`, follow the project's established unit-allocation practice and keep it local.
- Make text encoding, record format, decimal formatting, and path handling explicit when files are exchanged across programs or platforms.

## Keep reusable procedures free of hidden I/O

- Pass an output unit, callback, or diagnostic result when a library must report progress or errors.
- Keep terminal messages and prompts in the application layer. Do not make a library routine unexpectedly write to standard output or terminate the process.
- Use `error_unit` from `iso_fortran_env` for diagnostics at a program boundary when the selected standard supports it.
- Include the file path, operation, and relevant input context in diagnostics without exposing secrets or dumping large arrays.

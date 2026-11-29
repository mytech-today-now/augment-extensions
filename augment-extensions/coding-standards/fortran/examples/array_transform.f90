module vector_operations
  use, intrinsic :: iso_fortran_env, only: real64
  implicit none
  private

  public :: add_offset

contains

  subroutine add_offset(input, offset, output, status)
    real(real64), intent(in) :: input(:)
    real(real64), intent(in) :: offset
    real(real64), intent(out) :: output(:)
    integer, intent(out) :: status

    status = 0
    if (size(output) /= size(input)) then
      status = 1
      return
    end if

    output = input + offset
  end subroutine add_offset

end module vector_operations

program array_transform
  use, intrinsic :: iso_fortran_env, only: error_unit, output_unit, real64
  use vector_operations, only: add_offset
  implicit none

  real(real64), parameter :: offset = 2.5_real64
  real(real64) :: input(3)
  real(real64) :: output(3)
  integer :: status

  input = [1.0_real64, -2.0_real64, 4.0_real64]
  call add_offset(input, offset, output, status)
  if (status /= 0) then
    write(error_unit, '(a,i0)') 'add_offset failed with status ', status
    error stop 1
  end if

  write(output_unit, '(a,3(1x,f6.2))') 'shifted:', output
end program array_transform

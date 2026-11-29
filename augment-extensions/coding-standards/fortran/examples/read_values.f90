program read_values
  use, intrinsic :: iso_fortran_env, only: error_unit, iostat_end, output_unit, real64
  implicit none

  character(len=512) :: file_path
  character(len=512) :: io_message
  integer :: argument_status
  integer :: io_status
  integer :: unit_number
  real(real64) :: value
  real(real64) :: total

  call get_command_argument(1, file_path, status=argument_status)
  if (argument_status /= 0 .or. len_trim(file_path) == 0) then
    write(error_unit, '(a)') 'Usage: read_values <input-file>'
    error stop 2
  end if

  open(newunit=unit_number, file=trim(file_path), status='old', action='read', &
       iostat=io_status, iomsg=io_message)
  if (io_status /= 0) then
    write(error_unit, '(a)') 'Cannot open input file: '//trim(io_message)
    error stop 3
  end if

  total = 0.0_real64
  do
    read(unit_number, *, iostat=io_status, iomsg=io_message) value
    if (io_status == iostat_end) exit
    if (io_status /= 0) then
      close(unit_number)
      write(error_unit, '(a)') 'Cannot read input file: '//trim(io_message)
      error stop 4
    end if
    total = total + value
  end do

  close(unit_number, iostat=io_status, iomsg=io_message)
  if (io_status /= 0) then
    write(error_unit, '(a)') 'Cannot close input file: '//trim(io_message)
    error stop 5
  end if

  write(output_unit, '(a,1x,f8.3)') 'sum:', total
end program read_values

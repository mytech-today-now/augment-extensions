if(NOT DEFINED PROGRAM OR NOT DEFINED EXPECTED_CODE OR NOT DEFINED EXPECTED_OUTPUT)
  message(FATAL_ERROR "PROGRAM, EXPECTED_CODE, and EXPECTED_OUTPUT are required")
endif()
if(DEFINED ARGUMENT)
  execute_process(COMMAND "${PROGRAM}" "${ARGUMENT}"
    RESULT_VARIABLE actual OUTPUT_VARIABLE output ERROR_VARIABLE error TIMEOUT 8)
else()
  execute_process(COMMAND "${PROGRAM}"
    RESULT_VARIABLE actual OUTPUT_VARIABLE output ERROR_VARIABLE error TIMEOUT 8)
endif()
string(STRIP "${output}" output)
if(NOT "${actual}" STREQUAL "${EXPECTED_CODE}" OR NOT "${output}" STREQUAL "${EXPECTED_OUTPUT}")
  message(FATAL_ERROR "exit=${actual}, expected=${EXPECTED_CODE}; output=${output}; stderr=${error}")
endif()

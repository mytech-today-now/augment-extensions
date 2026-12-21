# 08. Testing and analysis

## Test the contract, not an implementation detail

Use matlab.unittest in a MATLAB environment supported by the consumer. Choose function-based or class-based tests to fit the project's conventions. Keep each test focused on a visible behavior such as a result, output shape, class, error identifier, file effect, or state transition.

Cover representative values and boundary conditions: scalar and nonsquare shapes, row and column vectors, empty input where supported, missing data, non-finite values, type conversions, invalid dimensions, and numeric values near a tolerance boundary. Use fixed small fixtures where possible. Avoid tests that depend on machine-specific paths, local data, network access, current time, or an uncontrolled random stream.

Use AbsTol and RelTol when testing floating-point results. Choose them based on the expected data scale and numerical method. Verify exact shape and type independently when those are part of the contract.

## Isolate paths and temporary resources

Use temporary folders and files for tests that perform I/O, and register cleanup immediately after creating a resource. Restore the MATLAB search path and current folder if a test changes them. Run tests in isolation when a test must change global state, and do not assume test execution order.

For tests using random values, seed a selected generator and restore the previous random state. Make the seed and generator visible in the test. For parallel tests, define whether results must be bitwise identical or satisfy a numerical tolerance.

## Use analyzer and runtime evidence appropriately

Use Code Analyzer messages and checkcode to find likely issues, then review each message in context. Message text and some analyzer capabilities vary by MATLAB release. Use the Profiler to investigate measured performance rather than treating static warnings as a benchmark.

Run tests on each MATLAB release and product combination the consumer supports. A passing result on one release does not prove compatibility with a different release, toolbox set, platform, GPU, or generated-code target. GNU Octave test results are separate evidence and do not establish MATLAB behavior.

```matlab
results = runtests('tests');
```

## Sources

- [runtests](../sources.md#numerical-behavior-testing-and-performance)
- [verifyEqual and numeric tolerances](../sources.md#numerical-behavior-testing-and-performance)
- [Random number generation](../sources.md#numerical-behavior-testing-and-performance)
- [checkcode and Code Analyzer](../sources.md#numerical-behavior-testing-and-performance)

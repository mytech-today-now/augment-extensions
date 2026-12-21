# 04. Numerical correctness and reproducibility

## Choose operators and numeric types from the mathematics

Use *, /, and ^ for matrix operations when that is the intended algebra. Use .*, ./, and .^ for element-wise formulas. Check dimensions before interpreting a successful operation as mathematically correct.

Choose single, double, integer, logical, and complex types deliberately. Document units and conversions at boundaries. Test integer range and conversion behavior instead of assuming that arithmetic promotes values in a particular way. Check for overflow, cancellation, ill-conditioned operations, and loss of precision where the domain makes them material.

## Define tolerances from the requirement

Avoid exact equality as a general test for floating-point results. Select an absolute tolerance for values near zero and a relative tolerance when acceptable error scales with the expected magnitude. State both when the range of values needs both. Tie tolerance choices to the algorithm and domain; do not copy a threshold solely because it makes a test pass.

MATLAB's matlab.unittest verifyEqual supports AbsTol and RelTol. The comparisons apply to matching numeric types and array shapes. Test shape and class separately when they are part of the contract. Exact comparisons remain appropriate for integer values, booleans, identifiers, and mathematical results that are exactly represented by the chosen type.

Decide how the application treats NaN, Inf, complex values, missing data, and empty arrays. Equality predicates do not all treat these values the same way. Add explicit tests for each supported case and reject unsupported values at the public boundary.

## Control random behavior without hiding global effects

Set a seed and generator when a test needs repeatable pseudorandom input. Restore the prior random-generator state after a helper changes the global stream, or pass a managed stream where the API supports it. A seed makes a sequence repeatable for a selected generator; it does not make unrelated code order-independent or guarantee identical behavior across every algorithm, release, worker, and hardware configuration.

For parallel random work, define stream or substream ownership per independent task and test the execution mode the project deploys. Do not share one mutable stream across workers without a documented and supported policy.

```matlab
verifyEqual(testCase, actual, expected, ...
    'AbsTol', absTol, 'RelTol', relTol);
```

## Sources

- [Compatible array sizes for basic operations](../sources.md#arrays-and-data)
- [verifyEqual and numeric tolerances](../sources.md#numerical-behavior-testing-and-performance)
- [Random number generation](../sources.md#numerical-behavior-testing-and-performance)

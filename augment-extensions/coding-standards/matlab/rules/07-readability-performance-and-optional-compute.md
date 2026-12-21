# 07. Readability, performance, and optional compute

## Keep the algorithm visible

Prefer code whose dimensions, units, and computational steps can be reviewed directly. Vectorize when it makes the operation clearer and avoids unnecessary repeated work. Do not replace a simple loop with a dense expression that creates large temporary arrays or obscures algorithmic intent.

Preallocate arrays when repeated growth is measurable or predictable. Choose an initialization with the correct class, size, and sparsity. For unknown output sizes, consider collecting bounded chunks or using a container whose growth behavior fits the workload.

## Measure before optimizing

Use the MATLAB Profiler on representative inputs to identify time costs. Check memory use and temporary allocation as well as elapsed time. Re-measure after a change and keep a correctness test around the optimized path. Code Analyzer messages are review signals, not proof that a rewrite is required. Their text can change between releases.

## Mark optional execution products

Parallel workers, GPU arrays, generated code, and deployment targets have their own product, license, hardware, release, and API requirements. Treat them as optional project features. Record the supported matrix, verify required functions and data types, and test both the intended execution path and any promised fallback.

For parallel loops, iterations must meet MATLAB's independence and variable-classification rules, and execution order is not a correctness contract. Account for startup and data-transfer costs. For GPU work, verify that the consumer has a supported device and required product, then account for transfer and memory costs. Do not claim acceleration without measuring the target workload.

Do not make a general module rule require a toolbox, GPU, cluster, MATLAB Coder, Simulink, or a deployment product.

```matlab
values = zeros(n, 1);
for k = 1:n
    values(k) = k^2;
end
```

## Sources

- [Preallocation](../sources.md#numerical-behavior-testing-and-performance)
- [checkcode and Code Analyzer](../sources.md#numerical-behavior-testing-and-performance)
- [Profiler](../sources.md#numerical-behavior-testing-and-performance)
- [Parallel for-loops](../sources.md#classes-and-optional-compute-products)
- [Run MATLAB functions on a GPU](../sources.md#classes-and-optional-compute-products)

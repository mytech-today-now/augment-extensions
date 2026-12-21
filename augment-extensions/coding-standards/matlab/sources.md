# MATLAB source references

Documentation was checked on 2026-12-20. The linked MathWorks pages currently identify themselves as R2026b. These are rolling references. Recheck the page for the consuming project's declared release and installed products before relying on version-sensitive behavior.

## Language, release, and organization

- [Function argument validation](https://www.mathworks.com/help/matlab/ref/arguments.html): syntax and version history. The arguments block was introduced in R2019b. Output argument validation and some code-generation capabilities have later boundaries.
- [Add functions to scripts](https://www.mathworks.com/help/matlab/matlab_prog/local-functions-in-scripts.html): script-local function scope and placement. Before R2024a, local functions in scripts had to appear after all script statements.
- [Scripts and functions](https://www.mathworks.com/help/matlab/matlab_prog/scripts-and-functions.html): base workspace behavior of scripts and separate function workspaces.
- [Files and folders that MATLAB accesses](https://www.mathworks.com/help/matlab/matlab_env/files-and-folders-that-matlab-accesses.html): current-folder and search-path lookup, precedence, and shadowing.
- [Add folders to the MATLAB search path](https://www.mathworks.com/help/matlab/ref/addpath.html): session path changes and the separate savepath operation.

## Arrays and data

- [Compatible array sizes for basic operations](https://www.mathworks.com/help/matlab/matlab_prog/compatible-array-sizes-for-basic-operations.html): implicit expansion and dimension compatibility for element-wise operations.
- [length](https://www.mathworks.com/help/matlab/ref/double.length.html): largest-dimension behavior for arrays. Prefer size or numel when a specific dimension or total element count is part of the contract.
- [mtimes](https://www.mathworks.com/help/matlab/ref/double.mtimes.html) and [times](https://www.mathworks.com/help/matlab/ref/double.times.html): matrix multiplication versus element-wise multiplication.
- [Data types](https://www.mathworks.com/help/matlab/data-types.html): built-in data types and their behaviors.
- [Table arrays](https://www.mathworks.com/help/matlab/ref/table.html): column-oriented variables, indexing forms, and release notes for direct table calculations.
- [Timetables](https://www.mathworks.com/help/matlab/ref/timetable.html): row-time and variable contracts for time series data.
- [Sparse matrices](https://www.mathworks.com/help/matlab/ref/sparse.html): sparse representation and supported creation forms.

## Validation, errors, and resources

- [validateattributes](https://www.mathworks.com/help/matlab/ref/validateattributes.html): class and attribute checks for function inputs. MathWorks recommends arguments blocks when the consuming release supports the required syntax.
- [mustBeFinite](https://www.mathworks.com/help/matlab/ref/mustbefinite.html), [mustBeReal](https://www.mathworks.com/help/matlab/ref/mustbereal.html), and [mustBeNonnegative](https://www.mathworks.com/help/matlab/ref/mustbenonnegative.html): reusable validation functions. The first two ignore empty inputs, so add an explicit emptiness check when empties are invalid.
- [onCleanup](https://www.mathworks.com/help/matlab/ref/oncleanup.html): cleanup callbacks for function completion, errors, or interruption.
- [load](https://www.mathworks.com/help/matlab/ref/load.html): MAT-file load behavior and the security warning that untrusted MAT files can execute code during initialization.
- [eval](https://www.mathworks.com/help/matlab/ref/eval.html) and [alternatives to eval](https://www.mathworks.com/help/matlab/matlab_prog/string-evaluation.html): dynamic expression evaluation, security considerations, and replacement patterns.

## Numerical behavior, testing, and performance

- [Random number generation](https://www.mathworks.com/help/matlab/ref/rng.html): generator state, seeds, and reproducibility.
- [matlab.unittest verifyEqual](https://www.mathworks.com/help/matlab/ref/matlab.unittest.qualifications.verifiable.verifyequal.html): equality requirements and absolute and relative tolerance options.
- [runtests](https://www.mathworks.com/help/matlab/ref/runtests.html): discovering and running tests in files and folders.
- [Preallocation](https://www.mathworks.com/help/matlab/matlab_prog/preallocating-arrays.html): potential memory and runtime cost of repeatedly growing arrays.
- [checkcode](https://www.mathworks.com/help/matlab/ref/checkcode.html): programmatic Code Analyzer messages. Message text can vary between releases.
- [Code Analyzer app](https://www.mathworks.com/help/matlab/ref/codeanalyzer-app.html): interactive app for reviewing code issues. The app was introduced in R2022b.
- [Profiler](https://www.mathworks.com/help/matlab/ref/profiler-app.html): profiling code to locate measured time costs. The Profiler app is not supported in MATLAB Online.

## Classes and optional compute products

- [Comparison of handle and value classes](https://www.mathworks.com/help/matlab/matlab_oop/comparing-handle-and-value-classes.html): copy and shared-reference behavior.
- [Parallel for-loops](https://www.mathworks.com/help/parallel-computing/parallel-for-loops-parfor.html): worker execution, iteration independence, and Parallel Computing Toolbox context.
- [Run MATLAB functions on a GPU](https://www.mathworks.com/help/parallel-computing/run-matlab-functions-on-a-gpu.html): GPU execution requirements and gpuArray behavior. GPU execution requires Parallel Computing Toolbox and supported hardware.

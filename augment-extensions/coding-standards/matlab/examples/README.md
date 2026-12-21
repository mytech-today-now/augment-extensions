# MATLAB examples

These files illustrate selected rules in this module. They are static files when Augx displays them. No example runs when the module is searched, shown, browsed, or linked.

## Release boundary

The scale_rows and compare_with_tolerance functions use arguments blocks, which were introduced in MATLAB R2019b. Do not treat R2019b as a module or consumer minimum. Check syntax and APIs against the MATLAB release declared by the consuming project.

## Expected behavior

- scale_rows([1 2; 3 4], [2; 3]) returns [2 4; 9 12].
- compare_with_tolerance([1 100], [1 + 1e-12 100.05], 1e-11, 1e-3) returns true.
- test_scale_rows.m verifies row scaling within a stated absolute tolerance and checks the row-count error identifier.
- temporary_text_file returns the line sample=42. Its onCleanup callback closes the handle and deletes the exact temporary file created by that call.

## Optional MATLAB commands

From the module directory in an installed MATLAB release that supports the example syntax, add the examples folder to the MATLAB path for the current session and run the tests:

    addpath(fullfile(pwd, 'examples'))
    results = runtests(fullfile(pwd, 'examples', 'test_scale_rows.m'))

To inspect files without executing the examples, read the .m files as text. Running tests is an explicit action by the consuming project. The examples use no network, credentials, toolbox, or user-provided paths.

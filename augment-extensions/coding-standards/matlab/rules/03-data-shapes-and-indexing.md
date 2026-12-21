# 03. Data shapes and indexing

## State the shape contract

Document whether an input is a scalar, row vector, column vector, matrix, or N-D array. Check each relevant dimension with size, numel, or an explicit shape test. Use length only when its largest-dimension behavior matches the data contract.

Use parentheses for indexing and assignment, and use colon indexing only when the selected dimension is clear. Distinguish linear indexing from row and column indexing. Avoid relying on implicit expansion unless the dimensions make the intended pairing obvious. Add shape tests for singleton dimensions, empty values, and row-versus-column inputs when those cases are accepted.

Use matrix operators for linear algebra and element-wise operators for per-element computations. For example, A * B performs matrix multiplication when dimensions permit, while A .* B multiplies corresponding elements and can use implicit expansion for compatible dimensions. Do not add a transpose or reshape merely to silence a size error until the intended dimensions are clear.

## Choose containers to match the data

Use numeric or logical arrays for homogeneous values. Use cells when elements need independent containers, and structures for named fields. Use string arrays or character vectors deliberately and normalize conversions at interfaces. Do not assume that empty strings, missing values, NaN, NaT, and undefined categorical values have identical semantics.

Use a table for column-oriented variables with names and potentially different types. Use a timetable when row times are part of the data contract. Check each operation against the target release because newer direct calculations on tables and timetables can be release-specific.

Sparse arrays are useful when zero entries dominate and the required operations support sparse inputs. Check class, storage, and downstream operations before converting. Avoid converting a large sparse array to full storage just for convenience.

```matlab
matrixProduct = A * B;
elementProduct = A .* B;
```

## Sources

- [Compatible array sizes for basic operations](../sources.md#arrays-and-data)
- [length](../sources.md#arrays-and-data)
- [Matrix multiplication and element-wise multiplication](../sources.md#arrays-and-data)
- [Table arrays](../sources.md#arrays-and-data)
- [Timetables](../sources.md#arrays-and-data)
- [Sparse matrices](../sources.md#arrays-and-data)

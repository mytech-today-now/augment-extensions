function matches = compare_with_tolerance(actual, expected, absTol, relTol)
%COMPARE_WITH_TOLERANCE Compare same-shaped finite arrays using explicit tolerances.
arguments
    actual (:,:) double {mustBeReal, mustBeFinite}
    expected (:,:) double {mustBeReal, mustBeFinite}
    absTol (1,1) double {mustBeNonnegative, mustBeFinite}
    relTol (1,1) double {mustBeNonnegative, mustBeFinite} = 0
end

if isempty(actual)
    error('matlabStandards:tolerance:EmptyInput', ...
        'Actual and expected arrays must not be empty.');
end

if ~isequal(size(actual), size(expected))
    error('matlabStandards:tolerance:ShapeMismatch', ...
        'Actual and expected arrays must have the same size.');
end

difference = abs(actual - expected);
within = difference <= absTol | difference <= relTol .* abs(expected);
matches = all(within(:));
end

function result = scale_rows(values, weights)
%SCALE_ROWS Scale each row by its corresponding finite weight.
% This example uses arguments validation, available since MATLAB R2019b.
arguments
    values (:,:) double {mustBeReal, mustBeFinite}
    weights (:,1) double {mustBeReal, mustBeFinite}
end

if isempty(values) || isempty(weights)
    error('matlabStandards:scaleRows:EmptyInput', ...
        'Values and weights must not be empty.');
end

if size(values, 1) ~= numel(weights)
    error('matlabStandards:scaleRows:RowCountMismatch', ...
        'Provide one weight for each row of values.');
end

result = values .* weights;
end

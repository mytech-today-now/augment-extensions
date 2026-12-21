function tests = test_scale_rows
tests = functiontests(localfunctions);
end

function testScalesRowsWithinTolerance(testCase)
actual = scale_rows([0.1 0.2; 0.3 0.4], [2; 3]);
expected = [0.2 0.4; 0.9 1.2];
verifyEqual(testCase, actual, expected, 'AbsTol', 1e-12);
end

function testRejectsWrongNumberOfWeights(testCase)
call = @() scale_rows([1 2; 3 4], 2);
verifyError(testCase, call, ...
    'matlabStandards:scaleRows:RowCountMismatch');
end

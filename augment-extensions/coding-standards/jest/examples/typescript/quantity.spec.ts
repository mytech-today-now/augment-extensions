import { expect, test } from '@jest/globals';
import { quantity } from './quantity';

test.each([0, 2, Number.MAX_SAFE_INTEGER])('accepts quantity %s', value => {
  expect(quantity(value)).toBe(value);
});
test.each([-1, 1.5, NaN])('rejects invalid quantity %s', value => {
  expect(() => quantity(value)).toThrow(RangeError);
});

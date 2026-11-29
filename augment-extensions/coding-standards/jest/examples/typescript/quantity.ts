export function quantity(value: number): number {
  if (!Number.isSafeInteger(value) || value < 0) {
    throw new RangeError('Quantity must be a nonnegative safe integer');
  }
  return value;
}

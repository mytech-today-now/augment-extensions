const { expect, jest: jestApi, test } = require('@jest/globals');
const { total, loadCart } = require('./cart.cjs');

test.each([[125, 2, 250], [0, 3, 0], [50, 0, 0]])(
  'totals %i cents times %i units as %i cents', (price, units, expected) => {
    expect(total(price, units)).toBe(expected);
  },
);
test.each([[-1, 1], [100, -1], [1.5, 1], [NaN, 1], [Number.MAX_SAFE_INTEGER, 2]])(
  'rejects invalid or overflowing total for %s and %s', (price, units) => {
    expect(() => total(price, units)).toThrow(RangeError);
  },
);
test('loads a cart through an injected local repository', async () => {
  const repository = { read: jestApi.fn().mockResolvedValue({ priceCents: 125, units: 2 }) };
  await expect(loadCart(repository, 'cart-1')).resolves.toEqual({ id: 'cart-1', totalCents: 250 });
  expect(repository.read).toHaveBeenCalledWith('cart-1');
  expect(repository.read).toHaveBeenCalledTimes(1);
});
test('rejects a missing cart', async () => {
  await expect(loadCart({ read: jestApi.fn().mockResolvedValue(null) }, 'absent'))
    .rejects.toThrow('Cart not found');
});
test('propagates repository rejection', async () => {
  await expect(loadCart({ read: jestApi.fn().mockRejectedValue(new Error('offline')) }, 'cart-1'))
    .rejects.toThrow('offline');
});
test('rejects an empty ID before reading', async () => {
  const repository = { read: jestApi.fn() };
  await expect(loadCart(repository, ' ')).rejects.toThrow(TypeError);
  expect(repository.read).not.toHaveBeenCalled();
});

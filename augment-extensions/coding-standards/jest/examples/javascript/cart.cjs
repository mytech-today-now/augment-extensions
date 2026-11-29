'use strict';

function total(priceCents, units) {
  if (!Number.isSafeInteger(priceCents) || priceCents < 0 ||
      !Number.isSafeInteger(units) || units < 0) {
    throw new RangeError('Price and units must be nonnegative safe integers');
  }
  const result = priceCents * units;
  if (!Number.isSafeInteger(result)) throw new RangeError('Total exceeds safe integer range');
  return result;
}

async function loadCart(repository, id) {
  if (typeof id !== 'string' || !id.trim()) throw new TypeError('Cart ID is required');
  const cart = await repository.read(id);
  if (!cart) throw new Error('Cart not found');
  return { id, totalCents: total(cart.priceCents, cart.units) };
}

module.exports = { total, loadCart };

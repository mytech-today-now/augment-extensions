'use strict';

function parsePageSize(value) {
  const pageSize = Number(value);
  if (!Number.isInteger(pageSize) || pageSize < 1 || pageSize > 100) {
    throw new RangeError('page size must be an integer from 1 to 100');
  }
  return pageSize;
}

module.exports = { parsePageSize };

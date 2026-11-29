'use strict';

function scheduleReminder(notify, delayMs) {
  if (!Number.isFinite(delayMs) || delayMs < 0) throw new RangeError('Delay must be nonnegative');
  const timer = setTimeout(notify, delayMs);
  return () => clearTimeout(timer);
}

function delayedValue(value, delayMs) {
  return new Promise(resolve => setTimeout(() => resolve(value), delayMs));
}

module.exports = { scheduleReminder, delayedValue };

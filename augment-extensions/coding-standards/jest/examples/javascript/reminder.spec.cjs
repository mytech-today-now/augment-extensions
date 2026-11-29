const { afterEach, expect, jest: jestApi, test } = require('@jest/globals');
const { scheduleReminder, delayedValue } = require('./reminder.cjs');

afterEach(() => {
  jestApi.clearAllTimers();
  jestApi.useRealTimers();
  jestApi.restoreAllMocks();
});

test('advances timers and promise callbacks without real waiting', async () => {
  jestApi.useFakeTimers();
  const finished = jestApi.fn();
  const work = delayedValue('ready', 25).then(value => { finished(value); return value; });
  await jestApi.advanceTimersByTimeAsync(24);
  expect(finished).not.toHaveBeenCalled();
  await jestApi.advanceTimersByTimeAsync(1);
  await expect(work).resolves.toBe('ready');
  expect(finished).toHaveBeenCalledWith('ready');
  expect(finished).toHaveBeenCalledTimes(1);
  expect(jestApi.getTimerCount()).toBe(0);
});
test('cancels a reminder and leaves no scheduled work', async () => {
  jestApi.useFakeTimers();
  const notify = jestApi.fn();
  const cancel = scheduleReminder(notify, 50);
  cancel();
  cancel();
  await jestApi.advanceTimersByTimeAsync(100);
  expect(notify).not.toHaveBeenCalled();
  expect(jestApi.getTimerCount()).toBe(0);
});
test('restores an intercepted clock method', () => {
  const original = Date.now;
  jestApi.spyOn(Date, 'now').mockReturnValue(123);
  expect(Date.now()).toBe(123);
  jestApi.restoreAllMocks();
  expect(Date.now).toBe(original);
});
test('rejects invalid timer input without allocating a timer', () => {
  jestApi.useFakeTimers();
  expect(() => scheduleReminder(jestApi.fn(), -1)).toThrow(RangeError);
  expect(jestApi.getTimerCount()).toBe(0);
});

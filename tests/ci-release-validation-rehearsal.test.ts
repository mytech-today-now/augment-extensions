import { expect, it } from 'vitest';

it('fails deliberately during the release-validation gate rehearsal', () => {
  expect(true).toBe(false);
});

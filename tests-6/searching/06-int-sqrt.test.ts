import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { intSqrt } = await load<typeof import('../../prep-questions-6/searching/06-int-sqrt.ts')>(
  'searching',
  '06-int-sqrt',
);

test('example: 8n -> 2n', () => assert.equal(intSqrt(8n), 2n));
test('0n -> 0n', () => assert.equal(intSqrt(0n), 0n));
test('1n -> 1n', () => assert.equal(intSqrt(1n), 1n));
test('perfect square: 49n -> 7n', () => assert.equal(intSqrt(49n), 7n));
test('just below a square: 48n -> 6n', () => assert.equal(intSqrt(48n), 6n));
test('every n up to 2,000 matches floor(sqrt(n))', () => {
  for (let n = 0; n <= 2000; n++)
    assert.equal(intSqrt(BigInt(n)), BigInt(Math.floor(Math.sqrt(n))), `n = ${n}`);
});
test('10^30 -> 10^15', () => assert.equal(intSqrt(10n ** 30n), 10n ** 15n));
test('(10^15 + 1)^2 - 1 -> 10^15 (Math.sqrt would round up here)', () =>
  assert.equal(intSqrt((10n ** 15n + 1n) ** 2n - 1n), 10n ** 15n));
test('2^100 + 12345 -> 2^50', () => assert.equal(intSqrt(2n ** 100n + 12345n), 2n ** 50n));
test('10^60 in O(log n) steps', () => {
  const start = Date.now();
  assert.equal(intSqrt(10n ** 60n + 7n), 10n ** 30n);
  const ms = Date.now() - start;
  assert.ok(ms < 100, `took ${ms}ms; binary search between 0 and n instead of counting up`);
});

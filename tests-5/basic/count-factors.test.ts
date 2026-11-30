import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { countFactors } = await load<typeof import('../../prep-questions-5/basic/count-factors.ts')>(
  'basic',
  'count-factors',
);

test('example: 24 -> 8', () => assert.equal(countFactors(24), 8));
test('perfect square: 16 -> 5 (4 counted once)', () => assert.equal(countFactors(16), 5));
test('1 -> 1', () => assert.equal(countFactors(1), 1));
test('2 -> 2', () => assert.equal(countFactors(2), 2));
test('36 -> 9', () => assert.equal(countFactors(36), 9));
test('prime: 97 -> 2', () => assert.equal(countFactors(97), 2));
test('1,000,000,000 -> 100', () => assert.equal(countFactors(1000000000), 100));
test('highly composite: 735,134,400 -> 1344', () => assert.equal(countFactors(735134400), 1344));
test('largest N (a prime) is fast: O(√N)', () => {
  const start = Date.now();
  assert.equal(countFactors(2147483647), 2);
  const ms = Date.now() - start;
  assert.ok(ms < 200, `took ${ms}ms; checking every i up to N is O(N)`);
});

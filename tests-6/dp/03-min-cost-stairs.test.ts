import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { minCostStairs } = await load<
  typeof import('../../prep-questions-6/dp/03-min-cost-stairs.ts')
>('dp', '03-min-cost-stairs');

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: [10, 15, 20] -> 15', () => assert.equal(minCostStairs([10, 15, 20]), 15));
test('[1, 100, 1, 1, 1, 100, 1, 1, 100, 1] -> 6', () =>
  assert.equal(minCostStairs([1, 100, 1, 1, 1, 100, 1, 1, 100, 1]), 6));
test('two steps -> the cheaper one', () => assert.equal(minCostStairs([5, 3]), 3));
test('all zero -> 0', () => assert.equal(minCostStairs([0, 0, 0, 0]), 0));
test('skipping two expensive steps in a row is not allowed', () =>
  assert.equal(minCostStairs([1, 50, 50, 1]), 51));
test('the input is not changed', () => {
  const a = [10, 15, 20];
  minCostStairs(a);
  assert.deepEqual(a, [10, 15, 20]);
});
test('N = 100,000 in O(N)', () => {
  const a = Array.from({ length: 100000 }, (_, i) => (i % 2 === 0 ? 1 : 1000));
  assert.equal(
    timed(200, 'each step only needs the two before it', () => minCostStairs(a)),
    50000,
  );
});

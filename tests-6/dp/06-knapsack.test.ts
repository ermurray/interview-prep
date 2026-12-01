import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { knapsack } = await load<typeof import('../../prep-questions-6/dp/06-knapsack.ts')>(
  'dp',
  '06-knapsack',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: weights [1, 3, 4, 5], values [1, 4, 5, 7], capacity 7 -> 9', () =>
  assert.equal(knapsack([1, 3, 4, 5], [1, 4, 5, 7], 7), 9));
test('capacity 0 -> 0', () => assert.equal(knapsack([1, 2], [10, 20], 0), 0));
test('no items -> 0', () => assert.equal(knapsack([], [], 10), 0));
test('nothing fits -> 0', () => assert.equal(knapsack([5, 6], [10, 20], 4), 0));
test('each item at most once', () => assert.equal(knapsack([1], [10], 5), 10));
test('greedy by value fails: [3, 2, 2], [5, 3, 3], 4 -> 6', () =>
  assert.equal(knapsack([3, 2, 2], [5, 3, 3], 4), 6));
test('the inputs are not changed', () => {
  const w = [1, 3];
  const v = [1, 4];
  knapsack(w, v, 3);
  assert.deepEqual(
    [w, v],
    [
      [1, 3],
      [1, 4],
    ],
  );
});
test('100 items, capacity 2,000 -> 3,208 in O(N × capacity)', () => {
  const w = Array.from({ length: 100 }, (_, i) => ((i * 37) % 97) + 1);
  const v = Array.from({ length: 100 }, (_, i) => ((i * 53) % 89) + 1);
  assert.equal(
    timed(500, 'trying every subset is O(2^N)', () => knapsack(w, v, 2000)),
    3208,
  );
});

import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { searchRange } = await load<
  typeof import('../../prep-questions-6/searching/03-search-range.ts')
>('searching', '03-search-range');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: [5, 7, 7, 8, 8, 10], 8 -> [3, 4]', () =>
  assert.deepEqual(searchRange([5, 7, 7, 8, 8, 10], 8), [3, 4]));
test('missing -> [-1, -1]', () => assert.deepEqual(searchRange([5, 7, 7, 8, 8, 10], 6), [-1, -1]));
test('[] -> [-1, -1]', () => assert.deepEqual(searchRange([], 0), [-1, -1]));
test('single match -> same start and end', () =>
  assert.deepEqual(searchRange([1, 2, 3], 2), [1, 1]));
test('whole array', () => assert.deepEqual(searchRange([4, 4, 4], 4), [0, 2]));
test('at the edges', () => {
  assert.deepEqual(searchRange([1, 1, 2, 3, 3], 1), [0, 1]);
  assert.deepEqual(searchRange([1, 1, 2, 3, 3], 3), [3, 4]);
});
test('1,000 calls on 1,000,000 equal values in O(log N) each', () => {
  const a = new Array<number>(1000000).fill(7);
  timed(500, 'finding one match and then walking left and right is O(N) here', () => {
    for (let i = 0; i < 1000; i++) assert.deepEqual(searchRange(a, 7), [0, 999999]);
  });
});

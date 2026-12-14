import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { longestIncreasingSubsequence } = await load<
  typeof import('../../prep-questions-6/dp/08-lis.ts')
>('dp', '08-lis');

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: [10, 9, 2, 5, 3, 7, 101, 18] -> 4', () =>
  assert.equal(longestIncreasingSubsequence([10, 9, 2, 5, 3, 7, 101, 18]), 4));
test('[] -> 0', () => assert.equal(longestIncreasingSubsequence([]), 0));
test('one element -> 1', () => assert.equal(longestIncreasingSubsequence([5]), 1));
test('strictly increasing: equal values do not count twice', () =>
  assert.equal(longestIncreasingSubsequence([7, 7, 7, 7]), 1));
test('descending -> 1', () => assert.equal(longestIncreasingSubsequence([5, 4, 3, 2, 1]), 1));
test('[0, 1, 0, 3, 2, 3] -> 4', () =>
  assert.equal(longestIncreasingSubsequence([0, 1, 0, 3, 2, 3]), 4));
test('negatives', () => assert.equal(longestIncreasingSubsequence([-5, -1, -3, 0, 2]), 4));
test('the input is not changed', () => {
  const a = [3, 1, 2];
  longestIncreasingSubsequence(a);
  assert.deepEqual(a, [3, 1, 2]);
});
test('N = 100,000 in O(N log N)', () => {
  const a = Array.from({ length: 100000 }, (_, i) => i % 1000);
  assert.equal(
    timed(500, 'the O(N²) table is too slow here; keep the smallest tail for each length', () =>
      longestIncreasingSubsequence(a),
    ),
    1000,
  );
});

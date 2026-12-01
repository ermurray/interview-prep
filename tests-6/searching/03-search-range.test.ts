import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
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
test('20,000 calls with a run of 200,000 in the middle of 1,000,000, in O(log N) each', () => {
  // 400,000 smaller values, then 200,000 copies of the target, then 400,000 larger values.
  const a = Array.from({ length: 1000000 }, (_, i) => {
    if (i < 400000) return 1;
    return i < 600000 ? 7 : 9;
  });
  const results: [number, number][] = [];
  timed(500, 'scanning from the ends, or walking out from one match, is O(N) here', () =>
    withForbidden(
      [
        'Array.prototype.indexOf',
        'Array.prototype.lastIndexOf',
        'Array.prototype.includes',
        'Array.prototype.findIndex',
      ],
      () => {
        for (let i = 0; i < 20000; i++) results.push(searchRange(a, 7));
      },
    ),
  );
  for (const r of results) assert.deepEqual(r, [400000, 599999]);
});

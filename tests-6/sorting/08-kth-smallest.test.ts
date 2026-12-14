import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import { randomInts } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { kthSmallest } = await load<
  typeof import('../../prep-questions-6/sorting/08-kth-smallest.ts')
>('sorting', '08-kth-smallest');

const run = (a: number[], k: number): number =>
  withForbidden(
    ['Array.prototype.sort', 'Array.prototype.toSorted', 'TypedArray.prototype.sort'],
    () => kthSmallest(a, k),
  );

test('example: [3, 2, 1, 5, 6, 4], k = 2 -> 2', () => assert.equal(run([3, 2, 1, 5, 6, 4], 2), 2));
test('k = 1 -> the minimum', () => assert.equal(run([7, -3, 5], 1), -3));
test('k = N -> the maximum', () => assert.equal(run([7, -3, 5], 3), 7));
test('one element', () => assert.equal(run([42], 1), 42));
test('duplicates: [3, 2, 3, 1, 2, 4, 5, 5, 6], k = 4 -> 3', () =>
  assert.equal(run([3, 2, 3, 1, 2, 4, 5, 5, 6], 4), 3));
test('all equal', () => assert.equal(run([2, 2, 2, 2], 3), 2));
test('every k on a random 200', () => {
  const a = randomInts(200, -50, 50, 3);
  const sorted = [...a].sort((x, y) => x - y);
  for (let k = 1; k <= a.length; k++) assert.equal(run(a, k), sorted[k - 1], `k = ${k}`);
});
test('the input is not changed', () => {
  const a = [3, 1, 2];
  run(a, 2);
  assert.deepEqual(a, [3, 1, 2]);
});
for (const [name, input] of [
  ['random 1,000,000', () => randomInts(1000000, -1e9, 1e9)],
  ['sorted 1,000,000', () => Array.from({ length: 1000000 }, (_, i) => i)],
  ['all equal 1,000,000', () => new Array<number>(1000000).fill(9)],
] as const) {
  test(`${name}: median in O(N) on average`, () => {
    const a = input();
    const want = [...a].sort((x, y) => x - y)[500000 - 1];
    const start = Date.now();
    assert.equal(run(a, 500000), want);
    const ms = Date.now() - start;
    assert.ok(
      ms < 1500,
      `took ${ms}ms; partition around a random pivot into less / equal / greater, then continue in one side only`,
    );
  });
}

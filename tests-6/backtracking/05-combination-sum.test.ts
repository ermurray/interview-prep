import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { combinationSum } = await load<
  typeof import('../../prep-questions-6/backtracking/05-combination-sum.ts')
>('backtracking', '05-combination-sum');

// Any order is accepted: compare the results sorted.
const key = (a: number[]): string => JSON.stringify(a);
const normal = (r: number[][]): string[] => r.map(key).sort();
const noDuplicates = (r: number[][]): void =>
  assert.equal(new Set(r.map(key)).size, r.length, 'the result contains duplicates');

test('example: [2, 3, 6, 7], 7 -> [[2, 2, 3], [7]]', () =>
  assert.deepEqual(normal(combinationSum([2, 3, 6, 7], 7)), normal([[2, 2, 3], [7]])));
test('[2, 3, 5], 8 -> 3 ways', () =>
  assert.deepEqual(
    normal(combinationSum([2, 3, 5], 8)),
    normal([
      [2, 2, 2, 2],
      [2, 3, 3],
      [3, 5],
    ]),
  ));
test('[2], 1 -> []', () => assert.deepEqual(combinationSum([2], 1), []));
test('target 0 -> [[]]', () => assert.deepEqual(combinationSum([1, 2], 0), [[]]));
test('unsorted candidates: each combination is ascending', () =>
  assert.deepEqual(normal(combinationSum([7, 3, 2, 6], 7)), normal([[2, 2, 3], [7]])));
test('[2, 3, 5, 7], 30: no duplicates', () => {
  const r = combinationSum([2, 3, 5, 7], 30);
  noDuplicates(r);
  assert.ok(r.every((c) => c.reduce((a, b) => a + b, 0) === 30));
  assert.equal(r.length, 45);
});
test('the input is not changed', () => {
  const a = [7, 3, 2, 6];
  combinationSum(a, 7);
  assert.deepEqual(a, [7, 3, 2, 6]);
});

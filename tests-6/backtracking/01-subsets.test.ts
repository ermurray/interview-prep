import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { subsets } = await load<typeof import('../../prep-questions-6/backtracking/01-subsets.ts')>(
  'backtracking',
  '01-subsets',
);

// Any order is accepted: compare the results sorted.
const key = (a: number[]): string => JSON.stringify(a);
const normal = (r: number[][]): string[] => r.map(key).sort();
const noDuplicates = (r: number[][]): void =>
  assert.equal(new Set(r.map(key)).size, r.length, 'the result contains duplicates');

const sortedSubsets = (r: number[][]): string[] =>
  normal(r.map((s) => [...s].sort((a, b) => a - b)));

test('example: [1, 2, 3] -> 8 subsets', () =>
  assert.deepEqual(
    sortedSubsets(subsets([1, 2, 3])),
    normal([[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]),
  ));
test('[] -> [[]] (only the empty set)', () => assert.deepEqual(subsets([]), [[]]));
test('[5] -> [[], [5]]', () => assert.deepEqual(sortedSubsets(subsets([5])), normal([[], [5]])));
test('no duplicate subsets', () => noDuplicates(subsets([1, 2, 3, 4])));
test('15 elements -> 32,768 subsets', () => {
  const r = subsets(Array.from({ length: 15 }, (_, i) => i));
  assert.equal(r.length, 32768);
  noDuplicates(r.map((s) => [...s].sort((a, b) => a - b)));
});
test('the input is not changed', () => {
  const a = [3, 1, 2];
  subsets(a);
  assert.deepEqual(a, [3, 1, 2]);
});

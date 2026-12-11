import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { permutationsUnique } = await load<
  typeof import('../../prep-questions-6/backtracking/03-permutations-unique.ts')
>('backtracking', '03-permutations-unique');

// Any order is accepted: compare the results sorted.
const key = (a: number[]): string => JSON.stringify(a);
const normal = (r: number[][]): string[] => r.map(key).sort();
const noDuplicates = (r: number[][]): void =>
  assert.equal(new Set(r.map(key)).size, r.length, 'the result contains duplicates');

test('example: [1, 1, 2] -> 3', () =>
  assert.deepEqual(
    normal(permutationsUnique([1, 1, 2])),
    normal([
      [1, 1, 2],
      [1, 2, 1],
      [2, 1, 1],
    ]),
  ));
test('[2, 2, 2] -> 1', () => assert.deepEqual(permutationsUnique([2, 2, 2]), [[2, 2, 2]]));
test('all different -> same as permutations', () =>
  assert.equal(permutationsUnique([1, 2, 3, 4]).length, 24));
test('[] -> [[]]', () => assert.deepEqual(permutationsUnique([]), [[]]));
test('unsorted input with duplicates: [3, 1, 3, 1] -> 6', () => {
  const r = permutationsUnique([3, 1, 3, 1]);
  assert.equal(r.length, 6);
  noDuplicates(r);
});
test('[1,1,1,1,2,2,2,2,3,3] -> 3,150, no duplicates', () => {
  const r = permutationsUnique([1, 1, 1, 1, 2, 2, 2, 2, 3, 3]);
  assert.equal(r.length, 3150);
  noDuplicates(r);
});
test('the input is not changed', () => {
  const a = [2, 1, 1];
  permutationsUnique(a);
  assert.deepEqual(a, [2, 1, 1]);
});

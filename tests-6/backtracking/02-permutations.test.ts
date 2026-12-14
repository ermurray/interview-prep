import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { permutations } = await load<
  typeof import('../../prep-questions-6/backtracking/02-permutations.ts')
>('backtracking', '02-permutations');

// Any order is accepted: compare the results sorted.
const key = (a: number[]): string => JSON.stringify(a);
const normal = (r: number[][]): string[] => r.map(key).sort();
const noDuplicates = (r: number[][]): void =>
  assert.equal(new Set(r.map(key)).size, r.length, 'the result contains duplicates');

test('example: [1, 2, 3] -> 6 permutations', () =>
  assert.deepEqual(
    normal(permutations([1, 2, 3])),
    normal([
      [1, 2, 3],
      [1, 3, 2],
      [2, 1, 3],
      [2, 3, 1],
      [3, 1, 2],
      [3, 2, 1],
    ]),
  ));
test('[] -> [[]]', () => assert.deepEqual(permutations([]), [[]]));
test('[7] -> [[7]]', () => assert.deepEqual(permutations([7]), [[7]]));
test('[0, 1] -> 2', () =>
  assert.deepEqual(
    normal(permutations([0, 1])),
    normal([
      [0, 1],
      [1, 0],
    ]),
  ));
test('8 elements -> 40,320 distinct permutations', () => {
  const r = permutations([1, 2, 3, 4, 5, 6, 7, 8]);
  assert.equal(r.length, 40320);
  noDuplicates(r);
  assert.ok(r.every((p) => p.length === 8));
});
test('the input is not changed', () => {
  const a = [1, 2, 3];
  permutations(a);
  assert.deepEqual(a, [1, 2, 3]);
});

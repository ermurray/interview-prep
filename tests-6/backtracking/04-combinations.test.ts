import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { combinations } = await load<
  typeof import('../../prep-questions-6/backtracking/04-combinations.ts')
>('backtracking', '04-combinations');

// Any order is accepted: compare the results sorted.
const key = (a: number[]): string => JSON.stringify(a);
const normal = (r: number[][]): string[] => r.map(key).sort();
const noDuplicates = (r: number[][]): void =>
  assert.equal(new Set(r.map(key)).size, r.length, 'the result contains duplicates');

test('example: n = 4, k = 2 -> 6', () =>
  assert.deepEqual(
    normal(combinations(4, 2)),
    normal([
      [1, 2],
      [1, 3],
      [1, 4],
      [2, 3],
      [2, 4],
      [3, 4],
    ]),
  ));
test('k = 0 -> [[]]', () => assert.deepEqual(combinations(5, 0), [[]]));
test('k = n -> one combination', () => assert.deepEqual(combinations(3, 3), [[1, 2, 3]]));
test('k = 1 -> each number alone', () =>
  assert.deepEqual(normal(combinations(3, 1)), normal([[1], [2], [3]])));
test('each combination is in ascending order', () =>
  assert.ok(combinations(6, 3).every((c) => c.every((x, i) => i === 0 || c[i - 1] < x))));
test('n = 20, k = 10 -> 184,756 distinct', () => {
  const r = combinations(20, 10);
  assert.equal(r.length, 184756);
  noDuplicates(r);
});

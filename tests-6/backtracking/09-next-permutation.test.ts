import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { nextPermutation } = await load<
  typeof import('../../prep-questions-6/backtracking/09-next-permutation.ts')
>('backtracking', '09-next-permutation');

test('example: [1, 2, 3] -> [1, 3, 2]', () =>
  assert.deepEqual(nextPermutation([1, 2, 3]), [1, 3, 2]));
test('last permutation wraps: [3, 2, 1] -> [1, 2, 3]', () =>
  assert.deepEqual(nextPermutation([3, 2, 1]), [1, 2, 3]));
test('duplicates: [1, 1, 5] -> [1, 5, 1]', () =>
  assert.deepEqual(nextPermutation([1, 1, 5]), [1, 5, 1]));
test('[1, 3, 5, 4, 2] -> [1, 4, 2, 3, 5]', () =>
  assert.deepEqual(nextPermutation([1, 3, 5, 4, 2]), [1, 4, 2, 3, 5]));
test('one element -> same', () => assert.deepEqual(nextPermutation([4]), [4]));
test('[] -> []', () => assert.deepEqual(nextPermutation([]), []));
test('all equal -> same', () => assert.deepEqual(nextPermutation([2, 2, 2]), [2, 2, 2]));
test('stepping from [1,2,3,4] visits all 24 in order and wraps', () => {
  let p = [1, 2, 3, 4];
  const seen = [p.join('')];
  for (let i = 0; i < 23; i++) {
    p = nextPermutation(p);
    seen.push(p.join(''));
  }
  assert.deepEqual(seen, seen.toSorted());
  assert.equal(new Set(seen).size, 24);
  assert.deepEqual(nextPermutation(p), [1, 2, 3, 4]);
});
test('the input is not changed', () => {
  const a = [1, 2, 3];
  nextPermutation(a);
  assert.deepEqual(a, [1, 2, 3]);
});
test('N = 1,000,000 in O(N)', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => 1000000 - i);
  a[999999] = 2;
  a[999998] = 1;
  const start = Date.now();
  const r = nextPermutation(a);
  const ms = Date.now() - start;
  assert.deepEqual(r.slice(-2), [2, 1]);
  assert.ok(ms < 500, `took ${ms}ms`);
});

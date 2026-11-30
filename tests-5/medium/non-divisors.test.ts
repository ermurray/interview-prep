import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { nonDivisors } = await load<typeof import('../../prep-questions-5/medium/non-divisors.ts')>(
  'medium',
  'non-divisors',
);

test('example: [4, 2, 1, 8, 3] -> [2, 3, 4, 1, 3]', () =>
  assert.deepEqual(nonDivisors([4, 2, 1, 8, 3]), [2, 3, 4, 1, 3]));
test('all equal -> all zeros', () => assert.deepEqual(nonDivisors([2, 2, 2]), [0, 0, 0]));
test('single element -> [0]', () => assert.deepEqual(nonDivisors([1]), [0]));
test('duplicates are each counted', () => assert.deepEqual(nonDivisors([1, 1, 2]), [1, 1, 0]));
test('a value is a divisor of itself', () => assert.deepEqual(nonDivisors([3, 6]), [1, 0]));
test('large input: values 1..N, fast', () => {
  const n = 50000;
  const a = Array.from({ length: n }, (_, i) => i + 1);
  const start = Date.now();
  const out = nonDivisors(a);
  const ms = Date.now() - start;
  assert.equal(out[0], 49999);
  assert.equal(out[n - 1], 49970);
  assert.equal(
    out.reduce((s, x) => s + x, 0),
    2499451275,
  );
  assert.ok(ms < 1000, `took ${ms}ms; comparing every pair is O(N²)`);
});

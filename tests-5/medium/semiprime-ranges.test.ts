import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { semiprimeRanges } = await load<
  typeof import('../../prep-questions-5/medium/semiprime-ranges.ts')
>('medium', 'semiprime-ranges');

test('example: 26, [1, 10, 16, 9], [26, 15, 20, 9] -> [10, 3, 0, 1]', () =>
  assert.deepEqual(semiprimeRanges(26, [1, 10, 16, 9], [26, 15, 20, 9]), [10, 3, 0, 1]));
test('N = 1 -> [0]', () => assert.deepEqual(semiprimeRanges(1, [1], [1]), [0]));
test('4 is the first semiprime (2 * 2)', () =>
  assert.deepEqual(semiprimeRanges(4, [1, 4], [3, 4]), [0, 1]));
test('a prime square counts: 49 = 7 * 7', () =>
  assert.deepEqual(semiprimeRanges(49, [49], [49]), [1]));
test('three prime factors do not count: 8, 12, 30', () =>
  assert.deepEqual(semiprimeRanges(30, [8, 12, 30], [8, 12, 30]), [0, 0, 0]));
test('primes do not count', () =>
  assert.deepEqual(semiprimeRanges(13, [11, 13], [11, 13]), [0, 0]));
test('large N with many queries', () => {
  const P = [1, 1, 25000, 49999];
  const Q = [50000, 4, 50000, 50000];
  for (let i = 0; i < 30000 - 4; i++) {
    P.push(1);
    Q.push(50000);
  }
  const start = Date.now();
  const out = semiprimeRanges(50000, P, Q);
  const ms = Date.now() - start;
  assert.deepEqual(out.slice(0, 4), [12110, 1, 5845, 0]);
  assert.equal(out.length, 30000);
  assert.equal(out[29999], 12110);
  assert.ok(ms < 500, `took ${ms}ms; answer each query with a prefix sum`);
});

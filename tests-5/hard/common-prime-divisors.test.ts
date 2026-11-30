import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { commonPrimeDivisors } = await load<
  typeof import('../../prep-questions-5/hard/common-prime-divisors.ts')
>('hard', 'common-prime-divisors');

test('example: [12, 7, 30, 1], [18, 49, 40, 1] -> 3', () =>
  assert.equal(commonPrimeDivisors([12, 7, 30, 1], [18, 49, 40, 1]), 3));
test('1 and 2 differ -> 0', () => assert.equal(commonPrimeDivisors([1], [2]), 0));
test('same large prime -> 1', () =>
  assert.equal(commonPrimeDivisors([2147483647], [2147483647]), 1));
test('different large primes -> 0', () =>
  assert.equal(commonPrimeDivisors([2147483647], [2147483629]), 0));
test('powers of the same prime match', () =>
  assert.equal(commonPrimeDivisors([8, 3], [1024, 243]), 2));
test('one extra prime on either side fails', () =>
  assert.equal(commonPrimeDivisors([6, 10], [12, 2]), 1));
test('6,000 pairs, fast', () => {
  const a = [];
  const b = [];
  for (let i = 0; i < 6000; i++) {
    a.push(2 ** (1 + (i % 30)));
    b.push(i % 2 ? 2 ** (1 + ((i * 7) % 30)) : 3 * 2 ** (i % 29));
  }
  const start = Date.now();
  assert.equal(commonPrimeDivisors(a, b), 3000);
  const ms = Date.now() - start;
  assert.ok(ms < 500, `took ${ms}ms; use gcd instead of factorising`);
});

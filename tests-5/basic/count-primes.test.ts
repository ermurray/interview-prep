import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { countPrimes } = await load<typeof import('../../prep-questions-5/basic/count-primes.ts')>(
  'basic',
  'count-primes',
);

test('example: 10 -> 4', () => assert.equal(countPrimes(10), 4));
test('0 -> 0', () => assert.equal(countPrimes(0), 0));
test('1 -> 0 (1 is not prime)', () => assert.equal(countPrimes(1), 0));
test('2 -> 1', () => assert.equal(countPrimes(2), 1));
test('3 -> 2', () => assert.equal(countPrimes(3), 2));
test('100 -> 25', () => assert.equal(countPrimes(100), 25));
test('a prime N is included: 97 -> 25', () => assert.equal(countPrimes(97), 25));
test('1,000,000 -> 78,498', () => assert.equal(countPrimes(1000000), 78498));
test('5,000,000 -> 348,513, fast', () => {
  const start = Date.now();
  assert.equal(countPrimes(5000000), 348513);
  const ms = Date.now() - start;
  assert.ok(ms < 1000, `took ${ms}ms; use a sieve, not trial division`);
});

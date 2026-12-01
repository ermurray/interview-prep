import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { fastPower } = await load<
  typeof import('../../prep-questions-6/recursion/05-fast-power.ts')
>('recursion', '05-fast-power');

test('example: 2^10 mod 1000 -> 24n', () => assert.equal(fastPower(2n, 10n, 1000n), 24n));
test('3^4 mod 100 -> 81n', () => assert.equal(fastPower(3n, 4n, 100n), 81n));
test('exponent 0 -> 1n', () => assert.equal(fastPower(7n, 0n, 13n), 1n));
test('mod 1 -> 0n', () => assert.equal(fastPower(7n, 5n, 1n), 0n));
test('base larger than mod', () => assert.equal(fastPower(1000n, 3n, 7n), 6n));
test('Fermat: 2^(p-1) mod p = 1 for p = 1,000,000,007', () =>
  assert.equal(fastPower(2n, 1000000006n, 1000000007n), 1n));
test('exponent 10^15 runs in O(log exp)', () => {
  const start = Date.now();
  assert.equal(fastPower(3n, 10n ** 15n, 1000000007n), 468606845n);
  const ms = Date.now() - start;
  assert.ok(ms < 100, `took ${ms}ms; multiplying exp times is O(exp)`);
});

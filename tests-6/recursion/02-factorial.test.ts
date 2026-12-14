import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { factorial } = await load<typeof import('../../prep-questions-6/recursion/02-factorial.ts')>(
  'recursion',
  '02-factorial',
);

test('example: 5 -> 120n', () => assert.equal(factorial(5), 120n));
test('0 -> 1n (the empty product)', () => assert.equal(factorial(0), 1n));
test('1 -> 1n', () => assert.equal(factorial(1), 1n));
test('returns a bigint', () => assert.equal(typeof factorial(3), 'bigint'));
test('20 -> 2,432,902,008,176,640,000n (past Number.MAX_SAFE_INTEGER)', () =>
  assert.equal(factorial(20), 2432902008176640000n));
test('25 -> exact', () => assert.equal(factorial(25), 15511210043330985984000000n));

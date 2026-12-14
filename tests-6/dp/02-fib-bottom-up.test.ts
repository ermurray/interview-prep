import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { fibMod } = await load<typeof import('../../prep-questions-6/dp/02-fib-bottom-up.ts')>(
  'dp',
  '02-fib-bottom-up',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: 10 -> 55', () => assert.equal(fibMod(10), 55));
test('0 -> 0', () => assert.equal(fibMod(0), 0));
test('1 -> 1', () => assert.equal(fibMod(1), 1));
test('50 -> 12,586,269,025 mod 1,000,000,007 = 586,268,941', () =>
  assert.equal(fibMod(50), 586268941));
test('100 -> 687,995,182', () => assert.equal(fibMod(100), 687995182));
test('1,000,000 -> 918,091,266, with no recursion', () =>
  assert.equal(
    timed(500, 'one loop, keeping only the last two values', () => fibMod(1000000)),
    918091266,
  ));

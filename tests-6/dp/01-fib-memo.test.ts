import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { fib } = await load<typeof import('../../prep-questions-6/dp/01-fib-memo.ts')>(
  'dp',
  '01-fib-memo',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: 10 -> 55', () => assert.equal(fib(10), 55));
test('0 -> 0', () => assert.equal(fib(0), 0));
test('1 -> 1', () => assert.equal(fib(1), 1));
test('2 -> 1', () => assert.equal(fib(2), 1));
test('20 -> 6,765', () => assert.equal(fib(20), 6765));
test('78 -> 8,944,394,323,791,464, fast', () =>
  assert.equal(
    timed(100, 'plain recursion makes ~10^16 calls; remember each answer', () => fib(78)),
    8944394323791464,
  ));
test('calling it again is still correct (no stale cache bugs)', () => {
  assert.equal(fib(30), 832040);
  assert.equal(fib(5), 5);
});

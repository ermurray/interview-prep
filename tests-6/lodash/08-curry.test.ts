import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { curry } = await load<typeof import('../../prep-questions-6/lodash/08-curry.ts')>(
  'lodash',
  '08-curry',
);

const add3 = (a: number, b: number, c: number): number => a + b + c;
type Fn = (...args: unknown[]) => unknown;
const call = (f: unknown, ...args: unknown[]): unknown => (f as Fn)(...args);

test('example: curry(add3)(1)(2)(3) -> 6', () => {
  const f = curry(add3);
  assert.equal(call(call(call(f, 1), 2), 3), 6);
});
test('all at once', () => assert.equal(call(curry(add3), 1, 2, 3), 6));
test('two then one', () => assert.equal(call(call(curry(add3), 1, 2), 3), 6));
test('one then two', () => assert.equal(call(call(curry(add3), 1), 2, 3), 6));
test('until enough arguments, the result is a function', () => {
  const f = curry(add3);
  assert.equal(typeof call(f, 1), 'function');
  assert.equal(typeof call(f, 1, 2), 'function');
});
test('calling with no arguments changes nothing', () => {
  const f = curry(add3);
  assert.equal(call(call(call(call(f), 1), 2), 3), 6);
});
test('partial functions can be reused', () => {
  const plus1 = call(curry(add3), 1);
  assert.equal(call(plus1, 2, 3), 6);
  assert.equal(call(plus1, 10, 20), 31);
  assert.equal(call(call(plus1, 2), 3), 6);
  assert.equal(call(call(plus1, 2), 4), 7);
});
test('extra arguments are passed through', () => {
  const f = curry((a: number, b: number, ...rest: number[]) => a + b + rest.length);
  assert.equal(call(call(f, 1), 2, 7, 7), 5);
});
test('a function of one argument', () =>
  assert.equal(
    call(
      curry((x: number) => x * 2),
      4,
    ),
    8,
  ));
test('a function of no arguments runs at the first call', () =>
  assert.equal(call(curry(() => 'done')), 'done'));

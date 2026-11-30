import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { compose, pipe } = await load<
  typeof import('../../prep-questions-2/js-from-scratch/compose.ts')
>('js-from-scratch', 'compose');

const add1 = (x: number) => x + 1;
const double = (x: number) => x * 2;

test('compose runs right to left', () => assert.equal(compose(add1, double)(5), 11));
test('pipe runs left to right', () => assert.equal(pipe(add1, double)(5), 12));
test('first function may take several arguments', () => {
  assert.equal(
    pipe(
      (a, b) => a + b,
      (x) => x * 10,
      String,
    )(1, 2),
    '30',
  );
  assert.equal(
    compose(
      String,
      (x) => x * 10,
      (a, b) => a + b,
    )(1, 2),
    '30',
  );
});
test('no functions -> identity', () => {
  assert.equal(compose()(7), 7);
  assert.equal(pipe()('x'), 'x');
});
test('single function', () => assert.equal(pipe(double)(4), 8));
test('preserves `this` for the first function', () => {
  const obj = {
    base: 10,
    run: pipe(function (this: { base: number }, x: number) {
      return this.base + x;
    }, double),
  };
  assert.equal(obj.run(1), 22);
});

// ---- more edge cases ----
test('compose with three functions runs right to left', () =>
  assert.equal(
    compose(
      (s) => `${s}c`,
      (s) => `${s}b`,
      (s) => `${s}a`,
    )(''),
    'abc',
  ));
test('pipe with three functions runs left to right', () =>
  assert.equal(
    pipe(
      (s) => `${s}a`,
      (s) => `${s}b`,
      (s) => `${s}c`,
    )(''),
    'abc',
  ));
test('compose with one function passes every argument', () =>
  assert.equal(compose((a, b, c) => a + b + c)(1, 2, 3), 6));
test('the composed function can be reused', () => {
  const f = pipe(add1, double);
  assert.equal(f(1), 4);
  assert.equal(f(2), 6);
});
test('falsy values flow through', () =>
  assert.equal(
    pipe(
      (x) => x,
      (x) => x,
    )(0),
    0,
  ));

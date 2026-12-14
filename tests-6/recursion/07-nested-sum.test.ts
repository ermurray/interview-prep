import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { nestedSum } = await load<
  typeof import('../../prep-questions-6/recursion/07-nested-sum.ts')
>('recursion', '07-nested-sum');

test('example: { a: 1, b: { c: 2, d: [3, 4] } } -> 10', () =>
  assert.equal(nestedSum({ a: 1, b: { c: 2, d: [3, 4] } }), 10));
test('a plain number -> itself', () => assert.equal(nestedSum(5), 5));
test('empty object -> 0', () => assert.equal(nestedSum({}), 0));
test('empty array -> 0', () => assert.equal(nestedSum([]), 0));
test('ignores strings, booleans and null', () =>
  assert.equal(nestedSum({ a: '5', b: true, c: null, d: [1, 'x', false, 2] }), 3));
test('arrays of objects of arrays', () =>
  assert.equal(nestedSum([{ a: [1, { b: 2 }] }, [[3]], { c: { d: { e: 4 } } }]), 10));
test('negatives and decimals', () => assert.equal(nestedSum([-1, 2.5, { x: -1.5 }]), 0));
test('the input is not changed', () => {
  const v = { a: [1, { b: 2 }] };
  nestedSum(v);
  assert.deepEqual(v, { a: [1, { b: 2 }] });
});

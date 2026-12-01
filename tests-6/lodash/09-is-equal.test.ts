import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { isEqual } = await load<typeof import('../../prep-questions-6/lodash/09-is-equal.ts')>(
  'lodash',
  '09-is-equal',
);

test('example: nested objects with the same content -> true', () =>
  assert.equal(isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }), true));
test('different nested value -> false', () =>
  assert.equal(isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 3 }] }), false));
test('primitives', () => {
  assert.equal(isEqual(1, 1), true);
  assert.equal(isEqual('a', 'a'), true);
  assert.equal(isEqual(1, '1'), false);
  assert.equal(isEqual(null, undefined), false);
  assert.equal(isEqual(true, 1), false);
});
test('NaN equals NaN', () => assert.equal(isEqual(Number.NaN, Number.NaN), true));
test('0 equals -0', () => assert.equal(isEqual(0, -0), true));
test('arrays: order and length matter', () => {
  assert.equal(isEqual([1, 2], [1, 2]), true);
  assert.equal(isEqual([1, 2], [2, 1]), false);
  assert.equal(isEqual([1, 2], [1, 2, 3]), false);
});
test('objects: key order does not matter', () =>
  assert.equal(isEqual({ a: 1, b: 2 }, { b: 2, a: 1 }), true));
test('objects: extra or missing keys -> false', () => {
  assert.equal(isEqual({ a: 1 }, { a: 1, b: 2 }), false);
  assert.equal(isEqual({ a: 1, b: 2 }, { a: 1 }), false);
  assert.equal(isEqual({ a: undefined }, { b: undefined }), false);
});
test('an array is not an object with the same keys', () =>
  assert.equal(isEqual([1], { 0: 1 }), false));
test('null vs object -> false', () => {
  assert.equal(isEqual(null, {}), false);
  assert.equal(isEqual({}, null), false);
});
test('dates compare by time', () => {
  assert.equal(isEqual(new Date(5), new Date(5)), true);
  assert.equal(isEqual(new Date(5), new Date(6)), false);
  assert.equal(isEqual(new Date(5), {}), false);
});
test('maps compare entries', () => {
  assert.equal(isEqual(new Map([['a', { x: 1 }]]), new Map([['a', { x: 1 }]])), true);
  assert.equal(isEqual(new Map([['a', 1]]), new Map([['a', 2]])), false);
  assert.equal(isEqual(new Map([['a', 1]]), new Map([['b', 1]])), false);
  assert.equal(isEqual(new Map(), {}), false);
});
test('sets of primitives compare members', () => {
  assert.equal(isEqual(new Set([1, 2]), new Set([2, 1])), true);
  assert.equal(isEqual(new Set([1, 2]), new Set([1, 3])), false);
  assert.equal(isEqual(new Set([1]), new Set([1, 2])), false);
});
test('the same object is equal to itself', () => {
  const o = { a: 1 };
  assert.equal(isEqual(o, o), true);
});
test('deep nesting', () => {
  const make = (leaf: number) => ({ a: [{ b: new Map([['k', [new Set([1]), new Date(leaf)]]]) }] });
  assert.equal(isEqual(make(1), make(1)), true);
  assert.equal(isEqual(make(1), make(2)), false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { get, set } = await load<typeof import('../../prep-questions-6/lodash/06-get-set.ts')>(
  'lodash',
  '06-get-set',
);

const data = () => ({ a: [{ b: { c: 3 } }], x: { y: null, z: 0 } });

test("example: get(obj, 'a[0].b.c') -> 3", () => assert.equal(get(data(), 'a[0].b.c'), 3));
test("dot form for indexes: 'a.0.b.c' -> 3", () => assert.equal(get(data(), 'a.0.b.c'), 3));
test("array path: ['a', 0, 'b', 'c'] -> 3", () => assert.equal(get(data(), ['a', 0, 'b', 'c']), 3));
test('missing path -> undefined', () => assert.equal(get(data(), 'a[0].nope.c'), undefined));
test("missing path with a default: get(obj, 'a.b.c', 'default') -> 'default'", () =>
  assert.equal(get(data(), 'a.b.c', 'default'), 'default'));
test('falsy values are returned, not replaced by the default', () => {
  assert.equal(get(data(), 'x.z', 5), 0);
  assert.equal(get(data(), 'x.y', 5), null);
});
test('through null -> default, without throwing', () =>
  assert.equal(get(data(), 'x.y.deeper', 'd'), 'd'));
test('object null or undefined -> default', () => {
  assert.equal(get(null, 'a', 1), 1);
  assert.equal(get(undefined, 'a'), undefined);
});
test('empty path -> the object itself', () => {
  const o = data();
  assert.equal(get(o, []), o);
});
test("example: set({}, 'a[0].b.c', 4) -> { a: [{ b: { c: 4 } }] }", () =>
  assert.deepEqual(set({}, 'a[0].b.c', 4), { a: [{ b: { c: 4 } }] }));
test('set mutates the object and returns it', () => {
  const o = data();
  const r = set(o, 'x.z', 9);
  assert.equal(r, o);
  assert.equal(o.x.z, 9);
});
test('set keeps what is already there', () => {
  const o = data();
  set(o, 'a[0].b.d', 5);
  assert.deepEqual(o.a[0].b, { c: 3, d: 5 });
});
test('set creates arrays for numeric segments and objects otherwise', () => {
  const o = set({}, ['list', 1, 'name'], 'Bo') as { list: unknown[] };
  assert.ok(Array.isArray(o.list));
  assert.equal(o.list.length, 2);
  assert.deepEqual(o.list[1], { name: 'Bo' });
  assert.deepEqual(set({}, 'm.k', 1), { m: { k: 1 } });
});
test('set replaces a primitive that is in the way', () =>
  assert.deepEqual(set({ a: 1 }, 'a.b', 2), { a: { b: 2 } }));

import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import load from '../helpers/load.ts';

const { cloneDeep } = await load<typeof import('../../prep-questions-6/lodash/10-clone-deep.ts')>(
  'lodash',
  '10-clone-deep',
);

const clone = <T>(v: T): T => withForbidden(['structuredClone'], () => cloneDeep(v));

test('example: a nested object is copied, not shared', () => {
  const o = { a: [1, { b: 2 }] };
  const c = clone(o);
  assert.deepEqual(c, o);
  assert.notEqual(c, o);
  assert.notEqual(c.a, o.a);
  assert.notEqual(c.a[1], o.a[1]);
});
test('primitives come back as they are', () => {
  assert.equal(clone(5), 5);
  assert.equal(clone('s'), 's');
  assert.equal(clone(null), null);
  assert.equal(clone(undefined), undefined);
});
test('changing the copy does not change the original', () => {
  const o = { list: [1, 2], inner: { n: 1 } };
  const c = clone(o);
  c.list.push(3);
  c.inner.n = 99;
  assert.deepEqual(o, { list: [1, 2], inner: { n: 1 } });
});
test('arrays stay arrays', () => {
  const c = clone([[1], [2]]);
  assert.ok(Array.isArray(c) && Array.isArray(c[0]));
  assert.deepEqual(c, [[1], [2]]);
});
test('dates are copied', () => {
  const d = new Date(1000);
  const c = clone({ d });
  assert.ok(c.d instanceof Date);
  assert.notEqual(c.d, d);
  assert.equal(c.d.getTime(), 1000);
});
test('maps are copied deeply', () => {
  const m = new Map([['k', { v: 1 }]]);
  const c = clone(m);
  assert.ok(c instanceof Map);
  assert.notEqual(c, m);
  assert.deepEqual(c.get('k'), { v: 1 });
  assert.notEqual(c.get('k'), m.get('k'));
});
test('sets are copied', () => {
  const s = new Set([1, 2]);
  const c = clone(s);
  assert.ok(c instanceof Set);
  assert.notEqual(c, s);
  assert.deepEqual([...c], [1, 2]);
});
test('circular references are kept, pointing into the copy', () => {
  interface Node {
    name: string;
    self?: Node;
    list: Node[];
  }
  const o: Node = { name: 'root', list: [] };
  o.self = o;
  o.list.push(o);
  const c = clone(o);
  assert.notEqual(c, o);
  assert.equal(c.self, c);
  assert.equal(c.list[0], c);
});
test('an object that appears twice is copied once and shared in the copy', () => {
  const shared = { n: 1 };
  const c = clone({ a: shared, b: shared });
  assert.equal(c.a, c.b);
  assert.notEqual(c.a, shared);
});
test('the input is not changed', () => {
  const o = { a: [1, { b: 2 }] };
  clone(o);
  assert.deepEqual(o, { a: [1, { b: 2 }] });
});

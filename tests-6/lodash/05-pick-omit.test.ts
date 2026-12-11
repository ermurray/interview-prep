import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { pick, omit } = await load<typeof import('../../prep-questions-6/lodash/05-pick-omit.ts')>(
  'lodash',
  '05-pick-omit',
);

const user = () => ({ id: 1, name: 'Ann', email: 'ann@example.com', admin: false });

test("example: pick(user, ['id', 'name']) -> { id: 1, name: 'Ann' }", () =>
  assert.deepEqual(pick(user(), ['id', 'name']), { id: 1, name: 'Ann' }));
test("example: omit(user, ['email', 'admin']) -> { id: 1, name: 'Ann' }", () =>
  assert.deepEqual(omit(user(), ['email', 'admin']), { id: 1, name: 'Ann' }));
test('pick no keys -> {}', () => assert.deepEqual(pick(user(), []), {}));
test('omit no keys -> a copy', () => {
  const u = user();
  const r = omit(u, []);
  assert.deepEqual(r, u);
  assert.notEqual(r, u);
});
test('pick keeps falsy values', () => assert.deepEqual(pick(user(), ['admin']), { admin: false }));
test('pick skips keys the object does not have', () => {
  const o: { a: number; b?: number } = { a: 1 };
  const r = pick(o, ['a', 'b']);
  assert.deepEqual(r, { a: 1 });
  assert.equal(Object.hasOwn(r, 'b'), false);
});
test('pick keeps undefined values that are really there', () => {
  const o = { a: undefined, b: 2 };
  assert.equal(Object.hasOwn(pick(o, ['a']), 'a'), true);
});
test('values are copied by reference (shallow)', () => {
  const o = { list: [1, 2], n: 1 };
  assert.equal(pick(o, ['list']).list, o.list);
  assert.equal(omit(o, ['n']).list, o.list);
});
test('the input is not changed', () => {
  const u = user();
  pick(u, ['id']);
  omit(u, ['id']);
  assert.deepEqual(u, user());
});

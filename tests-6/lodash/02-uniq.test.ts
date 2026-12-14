import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { uniq, uniqBy } = await load<typeof import('../../prep-questions-6/lodash/02-uniq.ts')>(
  'lodash',
  '02-uniq',
);

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: uniq([2, 1, 2, 3, 1]) -> [2, 1, 3] (first occurrence, original order)', () =>
  assert.deepEqual(uniq([2, 1, 2, 3, 1]), [2, 1, 3]));
test('uniq([]) -> []', () => assert.deepEqual(uniq([]), []));
test('uniq of strings', () => assert.deepEqual(uniq(['a', 'b', 'a']), ['a', 'b']));
test('uniq: NaN counts once', () =>
  assert.deepEqual(uniq([Number.NaN, 1, Number.NaN]), [Number.NaN, 1]));
test('uniq: 1 and "1" are different', () => assert.deepEqual(uniq([1, '1', 1]), [1, '1']));
test('uniq: objects are compared by reference', () => {
  const o = { a: 1 };
  assert.deepEqual(uniq([o, o, { a: 1 }]), [o, { a: 1 }]);
});
test('example: uniqBy([2.1, 1.2, 2.3], Math.floor) -> [2.1, 1.2]', () =>
  assert.deepEqual(uniqBy([2.1, 1.2, 2.3], Math.floor), [2.1, 1.2]));
test('uniqBy a property', () =>
  assert.deepEqual(
    uniqBy(
      [
        { id: 1, n: 'a' },
        { id: 2, n: 'b' },
        { id: 1, n: 'c' },
      ],
      (x) => x.id,
    ),
    [
      { id: 1, n: 'a' },
      { id: 2, n: 'b' },
    ],
  ));
test('uniqBy calls the key function once per element', () => {
  let calls = 0;
  uniqBy([1, 2, 3, 1], (x) => {
    calls += 1;
    return x;
  });
  assert.equal(calls, 4);
});
test('the input is not changed', () => {
  const a = [1, 1, 2];
  uniq(a);
  uniqBy(a, (x) => x);
  assert.deepEqual(a, [1, 1, 2]);
});
test('uniq: 1,000,000 elements in O(N)', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => i % 1000);
  timed(
    500,
    'checking each element against the result so far is O(N²); remember what you have seen',
    () => assert.equal(uniq(a).length, 1000),
  );
});
test('uniqBy: 1,000,000 elements in O(N)', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => ({ k: i % 50000 }));
  timed(1000, 'remember the keys you have seen', () =>
    assert.equal(uniqBy(a, (x) => x.k).length, 50000),
  );
});

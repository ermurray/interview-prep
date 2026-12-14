import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import load from '../helpers/load.ts';

const { flattenDeep, flattenDepth } = await load<
  typeof import('../../prep-questions-6/lodash/03-flatten-deep.ts')
>('lodash', '03-flatten-deep');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

const noFlat = <R>(fn: () => R): R =>
  withForbidden(['Array.prototype.flat', 'Array.prototype.flatMap'], fn);

test('example: flattenDeep([1, [2, [3, [4]], 5]]) -> [1, 2, 3, 4, 5]', () =>
  assert.deepEqual(
    noFlat(() => flattenDeep([1, [2, [3, [4]], 5]])),
    [1, 2, 3, 4, 5],
  ));
test('flattenDeep([]) -> []', () =>
  assert.deepEqual(
    noFlat(() => flattenDeep([])),
    [],
  ));
test('empty arrays disappear', () =>
  assert.deepEqual(
    noFlat(() => flattenDeep([[], [[]], 1])),
    [1],
  ));
test('keeps any kind of value, in order', () =>
  assert.deepEqual(
    noFlat(() => flattenDeep(['a', [null, [undefined, [{ x: 1 }]]]])),
    ['a', null, undefined, { x: 1 }],
  ));
test('example: flattenDepth([1, [2, [3, [4]], 5]], 1) -> [1, 2, [3, [4]], 5]', () =>
  assert.deepEqual(
    noFlat(() => flattenDepth([1, [2, [3, [4]], 5]], 1)),
    [1, 2, [3, [4]], 5],
  ));
test('flattenDepth 2', () =>
  assert.deepEqual(
    noFlat(() => flattenDepth([1, [2, [3, [4]], 5]], 2)),
    [1, 2, 3, [4], 5],
  ));
test('flattenDepth 0 -> a shallow copy', () => {
  const a = [1, [2]];
  const r = noFlat(() => flattenDepth(a, 0));
  assert.deepEqual(r, [1, [2]]);
  assert.notEqual(r, a);
});
test('flattenDepth with no depth flattens one level', () =>
  assert.deepEqual(
    noFlat(() => flattenDepth([1, [2, [3]]])),
    [1, 2, [3]],
  ));
test('the input is not changed', () => {
  const a = [1, [2, [3]]];
  noFlat(() => flattenDeep(a));
  noFlat(() => flattenDepth(a, 1));
  assert.deepEqual(a, [1, [2, [3]]]);
});
test('flattenDeep: 1,000,000 values in O(N)', () => {
  const a = Array.from({ length: 1000 }, (_, i) => [
    i,
    [i, [i, Array.from({ length: 997 }, () => i)]],
  ]);
  timed(1000, 'push into one result array instead of concatenating new arrays at every level', () =>
    assert.equal(noFlat(() => flattenDeep(a)).length, 1000000),
  );
});

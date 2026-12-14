import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { chunk } = await load<typeof import('../../prep-questions-6/lodash/01-chunk.ts')>(
  'lodash',
  '01-chunk',
);

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: [1, 2, 3, 4, 5], 2 -> [[1, 2], [3, 4], [5]]', () =>
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]));
test('divides evenly', () =>
  assert.deepEqual(chunk(['a', 'b', 'c', 'd'], 2), [
    ['a', 'b'],
    ['c', 'd'],
  ]));
test('size 1', () => assert.deepEqual(chunk([1, 2, 3], 1), [[1], [2], [3]]));
test('size >= length -> one chunk', () => assert.deepEqual(chunk([1, 2, 3], 5), [[1, 2, 3]]));
test('[] -> []', () => assert.deepEqual(chunk([], 3), []));
test('size 0 or negative -> []', () => {
  assert.deepEqual(chunk([1, 2], 0), []);
  assert.deepEqual(chunk([1, 2], -1), []);
});
test('chunks are new arrays; the input is not changed', () => {
  const a = [1, 2, 3];
  const r = chunk(a, 3);
  assert.notEqual(r[0], a);
  assert.deepEqual(a, [1, 2, 3]);
});
test('1,000,000 elements in O(N)', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => i);
  timed(500, 'slice each chunk once', () => {
    const r = chunk(a, 3);
    assert.equal(r.length, 333334);
    assert.deepEqual(r.at(-1), [999999]);
  });
});

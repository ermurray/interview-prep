import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { lowerBound } = await load<
  typeof import('../../prep-questions-6/searching/04-lower-bound.ts')
>('searching', '04-lower-bound');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: [1, 3, 5, 6], 5 -> 2', () => assert.equal(lowerBound([1, 3, 5, 6], 5), 2));
test('between values: [1, 3, 5, 6], 2 -> 1', () => assert.equal(lowerBound([1, 3, 5, 6], 2), 1));
test('past the end: [1, 3, 5, 6], 7 -> 4', () => assert.equal(lowerBound([1, 3, 5, 6], 7), 4));
test('before the start: [1, 3, 5, 6], 0 -> 0', () => assert.equal(lowerBound([1, 3, 5, 6], 0), 0));
test('[] -> 0', () => assert.equal(lowerBound([], 3), 0));
test('duplicates: the first of them', () => assert.equal(lowerBound([1, 2, 2, 2, 3], 2), 1));
test('inserting at the answer keeps the array sorted', () => {
  const a = [2, 4, 4, 8, 16];
  for (const t of [1, 2, 3, 4, 5, 16, 17]) {
    const i = lowerBound(a, t);
    const b = [...a.slice(0, i), t, ...a.slice(i)];
    assert.deepEqual(
      b,
      b.toSorted((x, y) => x - y),
      `target ${t}`,
    );
    assert.ok(i === 0 || a[i - 1] < t, `target ${t}: everything before index ${i} is smaller`);
  }
});
test('100,000 calls on 1,000,000 values in O(log N) each', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => Math.floor(i / 2));
  timed(500, 'halve the range on every step', () => {
    for (let i = 0; i < 100000; i++) assert.equal(lowerBound(a, i * 5), i * 10);
  });
});

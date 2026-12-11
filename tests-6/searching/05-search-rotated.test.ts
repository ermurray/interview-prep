import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { searchRotated } = await load<
  typeof import('../../prep-questions-6/searching/05-search-rotated.ts')
>('searching', '05-search-rotated');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: [4, 5, 6, 7, 0, 1, 2], 0 -> 4', () =>
  assert.equal(searchRotated([4, 5, 6, 7, 0, 1, 2], 0), 4));
test('[4, 5, 6, 7, 0, 1, 2], 3 -> -1', () =>
  assert.equal(searchRotated([4, 5, 6, 7, 0, 1, 2], 3), -1));
test('in the left part', () => assert.equal(searchRotated([4, 5, 6, 7, 0, 1, 2], 5), 1));
test('not rotated', () => assert.equal(searchRotated([1, 2, 3, 4, 5], 4), 3));
test('[] -> -1', () => assert.equal(searchRotated([], 1), -1));
test('one element', () => {
  assert.equal(searchRotated([1], 1), 0);
  assert.equal(searchRotated([1], 0), -1);
});
test('two elements rotated', () => {
  assert.equal(searchRotated([3, 1], 1), 1);
  assert.equal(searchRotated([3, 1], 3), 0);
});
test('every rotation of [0..9], every target', () => {
  const base = Array.from({ length: 10 }, (_, i) => i * 10);
  for (let r = 0; r < 10; r++) {
    const a = [...base.slice(r), ...base.slice(0, r)];
    for (let t = -5; t <= 95; t += 5) {
      const want = t % 10 === 0 && t >= 0 ? (t / 10 - r + 10) % 10 : -1;
      assert.equal(searchRotated(a, t), want, `rotation ${r}, target ${t}`);
    }
  }
});
test('10,000 lookups in 1,000,000 elements in O(log N) each', () => {
  const n = 1000000;
  const a = Array.from({ length: n }, (_, i) => (i + 300000) % n);
  timed(500, 'decide which half is sorted, then whether the target is in it', () => {
    for (let i = 0; i < 10000; i++) {
      const t = (i * 997) % n;
      assert.equal(searchRotated(a, t), (t - 300000 + n) % n);
    }
  });
});

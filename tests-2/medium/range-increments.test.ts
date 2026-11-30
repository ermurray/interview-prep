import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { rangeIncrements } = await load<
  typeof import('../../prep-questions-2/medium/range-increments.ts')
>('medium', 'range-increments');

test('example', () =>
  assert.deepEqual(
    rangeIncrements(5, [
      [1, 3, 2],
      [2, 4, 3],
      [0, 2, -2],
    ]),
    [-2, 0, 3, 5, 3],
  ));
test('no operations -> zeros', () => assert.deepEqual(rangeIncrements(3, []), [0, 0, 0]));
test('single-cell ranges', () =>
  assert.deepEqual(
    rangeIncrements(3, [
      [0, 0, 5],
      [2, 2, -1],
    ]),
    [5, 0, -1],
  ));
test('full range', () =>
  assert.deepEqual(
    rangeIncrements(4, [
      [0, 3, 1],
      [0, 3, 1],
    ]),
    [2, 2, 2, 2],
  ));
test('performance: N = M = 100,000 full-range operations', () => {
  const ops = Array.from({ length: 100000 }, (): [number, number, number] => [0, 99999, 1]);
  const start = Date.now();
  const out = rangeIncrements(100000, ops);
  const ms = Date.now() - start;
  assert.equal(out[0], 100000);
  assert.equal(out[99999], 100000);
  assert.ok(ms < 500, `took ${ms}ms; applying every operation cell by cell is O(N·M)`);
});

// ---- more edge cases ----
test('N = 1', () =>
  assert.deepEqual(
    rangeIncrements(1, [
      [0, 0, 7],
      [0, 0, -2],
    ]),
    [5],
  ));
test('operations that cancel out', () =>
  assert.deepEqual(
    rangeIncrements(3, [
      [0, 2, 5],
      [0, 2, -5],
    ]),
    [0, 0, 0],
  ));
test('range touching the last counter', () =>
  assert.deepEqual(rangeIncrements(4, [[2, 3, 1]]), [0, 0, 1, 1]));
test('negative values only', () =>
  assert.deepEqual(
    rangeIncrements(3, [
      [0, 1, -1000],
      [1, 2, -1000],
    ]),
    [-1000, -2000, -1000],
  ));
test('adjacent ranges do not overlap', () =>
  assert.deepEqual(
    rangeIncrements(4, [
      [0, 1, 1],
      [2, 3, 2],
    ]),
    [1, 1, 2, 2],
  ));

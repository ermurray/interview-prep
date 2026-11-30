import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { countTriangles } = await load<
  typeof import('../../prep-questions-5/medium/count-triangles.ts')
>('medium', 'count-triangles');

test('example: [4, 6, 3, 7] -> 3', () => assert.equal(countTriangles([4, 6, 3, 7]), 3));
test('[1, 2, 3] -> 0 (equal is not greater)', () => assert.equal(countTriangles([1, 2, 3]), 0));
test('empty -> 0', () => assert.equal(countTriangles([]), 0));
test('fewer than 3 elements -> 0', () => assert.equal(countTriangles([5, 5]), 0));
test('equilateral', () => assert.equal(countTriangles([1, 1, 1]), 1));
test('four equal lengths -> 4', () => assert.equal(countTriangles([2, 2, 2, 2]), 4));
test('the input is not changed', () => {
  const a = [7, 3, 6, 4];
  countTriangles(a);
  assert.deepEqual(a, [7, 3, 6, 4]);
});
test('large equal values: no overflow', () =>
  assert.equal(countTriangles(new Array(1000).fill(1000000000)), 166167000));
test('N = 1,000 runs in O(N²)', () => {
  const a = Array.from({ length: 1000 }, (_, i) => i + 1);
  const start = Date.now();
  assert.equal(countTriangles(a), 82958750);
  const ms = Date.now() - start;
  assert.ok(ms < 100, `took ${ms}ms; three nested loops are O(N³)`);
});

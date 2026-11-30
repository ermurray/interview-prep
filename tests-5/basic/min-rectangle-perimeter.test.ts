import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { minRectanglePerimeter } = await load<
  typeof import('../../prep-questions-5/basic/min-rectangle-perimeter.ts')
>('basic', 'min-rectangle-perimeter');

test('example: 30 -> 22 (5 x 6)', () => assert.equal(minRectanglePerimeter(30), 22));
test('square: 36 -> 24', () => assert.equal(minRectanglePerimeter(36), 24));
test('prime: 101 -> 204', () => assert.equal(minRectanglePerimeter(101), 204));
test('1 -> 4', () => assert.equal(minRectanglePerimeter(1), 4));
test('2 -> 6', () => assert.equal(minRectanglePerimeter(2), 6));
test('1,000,000,000 -> 126,500', () => assert.equal(minRectanglePerimeter(1000000000), 126500));
test('large prime 999,999,937 is fast', () => {
  const start = Date.now();
  assert.equal(minRectanglePerimeter(999999937), 1999999876);
  const ms = Date.now() - start;
  assert.ok(ms < 200, `took ${ms}ms; only divisors up to √N need checking`);
});
test('large prime 982,451,653', () => assert.equal(minRectanglePerimeter(982451653), 1964903308));

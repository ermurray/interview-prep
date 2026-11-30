import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { circleStops } = await load<typeof import('../../prep-questions-5/basic/circle-stops.ts')>(
  'basic',
  'circle-stops',
);

test('example: 10, 4 -> 5', () => assert.equal(circleStops(10, 4), 5));
test('coprime: 7, 3 -> 7 (every lamp)', () => assert.equal(circleStops(7, 3), 7));
test('M = N -> 1', () => assert.equal(circleStops(6, 6), 1));
test('one lamp -> 1', () => assert.equal(circleStops(1, 5), 1));
test('M > N: 12, 18 -> 2', () => assert.equal(circleStops(12, 18), 2));
test('M = 1 visits every lamp', () => assert.equal(circleStops(1000000000, 1), 1000000000));
test('large N and M are fast: O(log)', () => {
  const start = Date.now();
  assert.equal(circleStops(1000000000, 999999999), 1000000000);
  assert.equal(circleStops(999999937, 1000000000), 999999937);
  const ms = Date.now() - start;
  assert.ok(ms < 100, `took ${ms}ms; simulating the robot is O(N), use gcd`);
});

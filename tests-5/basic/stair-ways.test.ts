import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { stairWays } = await load<typeof import('../../prep-questions-5/basic/stair-ways.ts')>(
  'basic',
  'stair-ways',
);

test('example: 4 -> 5', () => assert.equal(stairWays(4), 5));
test('0 -> 1 (the empty climb)', () => assert.equal(stairWays(0), 1));
test('1 -> 1', () => assert.equal(stairWays(1), 1));
test('2 -> 2', () => assert.equal(stairWays(2), 2));
test('3 -> 3', () => assert.equal(stairWays(3), 3));
test('10 -> 89', () => assert.equal(stairWays(10), 89));
test('50 -> 365,010,934 (already past the modulus)', () => assert.equal(stairWays(50), 365010934));
test('100 -> 782,204,094 (needs the modulo at every step)', () =>
  assert.equal(stairWays(100), 782204094));
test('1,000,000 is fast', () => {
  const start = Date.now();
  assert.equal(stairWays(1000000), 534400663);
  const ms = Date.now() - start;
  assert.ok(ms < 500, `took ${ms}ms; plain recursion is exponential`);
});

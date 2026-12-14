import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { houseRobber } = await load<typeof import('../../prep-questions-6/dp/04-house-robber.ts')>(
  'dp',
  '04-house-robber',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test('example: [1, 2, 3, 1] -> 4', () => assert.equal(houseRobber([1, 2, 3, 1]), 4));
test('[2, 7, 9, 3, 1] -> 12', () => assert.equal(houseRobber([2, 7, 9, 3, 1]), 12));
test('[] -> 0', () => assert.equal(houseRobber([]), 0));
test('one house -> its value', () => assert.equal(houseRobber([5]), 5));
test('two houses -> the bigger', () => assert.equal(houseRobber([3, 8]), 8));
test('skipping two in a row can be best: [2, 1, 1, 9] -> 11', () =>
  assert.equal(houseRobber([2, 1, 1, 9]), 11));
test('the input is not changed', () => {
  const a = [2, 7, 9];
  houseRobber(a);
  assert.deepEqual(a, [2, 7, 9]);
});
test('N = 100,000 in O(N)', () => {
  const a = new Array<number>(100000).fill(1);
  assert.equal(
    timed(200, 'trying every subset is O(2^N)', () => houseRobber(a)),
    50000,
  );
});

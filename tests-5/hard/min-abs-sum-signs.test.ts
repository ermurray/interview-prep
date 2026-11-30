import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { minAbsSumSigns } = await load<
  typeof import('../../prep-questions-5/hard/min-abs-sum-signs.ts')
>('hard', 'min-abs-sum-signs');

test('example: [3, 1, 4, 2, 2] -> 0', () => assert.equal(minAbsSumSigns([3, 1, 4, 2, 2]), 0));
test('[10, 3] -> 7', () => assert.equal(minAbsSumSigns([10, 3]), 7));
test('empty -> 0', () => assert.equal(minAbsSumSigns([]), 0));
test('single element -> its absolute value', () => assert.equal(minAbsSumSigns([7]), 7));
test('negatives: [-100, 1, 1] -> 98', () => assert.equal(minAbsSumSigns([-100, 1, 1]), 98));
test('zeros do not matter', () => assert.equal(minAbsSumSigns([0, 0, 5]), 5));
test('large input, fast', () => {
  const a = Array.from({ length: 20000 }, (_, i) => ((i * 37) % 201) - 100);
  const start = Date.now();
  assert.equal(minAbsSumSigns(a), 0);
  const ms = Date.now() - start;
  assert.ok(ms < 2000, `took ${ms}ms; group equal values instead of one DP pass per element`);
});
test('large input: 19,999 hundreds and a 99 -> 1', () => {
  const a = new Array(20000).fill(100);
  a[0] = 99;
  assert.equal(minAbsSumSigns(a), 1);
});

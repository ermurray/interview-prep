import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { fibonacciFrog } = await load<
  typeof import('../../prep-questions-5/hard/fibonacci-frog.ts')
>('hard', 'fibonacci-frog');

test('example: [0, 1, 0, 0, 1, 0] -> 2', () => assert.equal(fibonacciFrog([0, 1, 0, 0, 1, 0]), 2));
test('no river -> 1', () => assert.equal(fibonacciFrog([]), 1));
test('distance 5 in one jump', () => assert.equal(fibonacciFrog([0, 0, 0, 0]), 1));
test('distance 6 with no leaves -> -1', () => assert.equal(fibonacciFrog([0, 0, 0, 0, 0]), -1));
test('distance 8 in one jump: leaves are optional', () =>
  assert.equal(fibonacciFrog([0, 0, 0, 0, 0, 1, 1]), 1));
test('a leaf that does not help -> -1', () => assert.equal(fibonacciFrog([0, 0, 0, 0, 0, 1]), -1));
test('a leaf that makes it possible -> 2', () =>
  assert.equal(fibonacciFrog([0, 0, 1, 0, 0, 0, 0, 0, 0, 0]), 2));
test('large input, all leaves -> 6', () =>
  assert.equal(fibonacciFrog(new Array(100000).fill(1)), 6));
test('large input, no leaves -> -1', () =>
  assert.equal(fibonacciFrog(new Array(100000).fill(0)), -1));
test('large input, a leaf every 13 -> -1', () => {
  const a = new Array(100000).fill(0);
  for (let i = 0; i < a.length; i += 13) a[i] = 1;
  assert.equal(fibonacciFrog(a), -1);
});

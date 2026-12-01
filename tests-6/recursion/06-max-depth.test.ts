import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { maxDepth } = await load<typeof import('../../prep-questions-6/recursion/06-max-depth.ts')>(
  'recursion',
  '06-max-depth',
);

test('example: [1, [2, [3]]] -> 3', () => assert.equal(maxDepth([1, [2, [3]]]), 3));
test('[] -> 1 (the outer array counts)', () => assert.equal(maxDepth([]), 1));
test('flat array -> 1', () => assert.equal(maxDepth([1, 2, 3]), 1));
test('empty arrays still count: [[], [[]]] -> 3', () => assert.equal(maxDepth([[], [[]]]), 3));
test('deepest branch wins', () => assert.equal(maxDepth([[[[1]]], [2], 3]), 4));
test('depth 1,000', () => {
  let a: (number | unknown[])[] = [1];
  for (let i = 1; i < 1000; i++) a = [a];
  assert.equal(maxDepth(a as Parameters<typeof maxDepth>[0]), 1000);
});

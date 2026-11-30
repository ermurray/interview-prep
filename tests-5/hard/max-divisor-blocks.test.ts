import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { maxDivisorBlocks } = await load<
  typeof import('../../prep-questions-5/hard/max-divisor-blocks.ts')
>('hard', 'max-divisor-blocks');

test('example: [1, 3, 2, 1, 4, 1, 2, 5, 1] -> 3', () =>
  assert.equal(maxDivisorBlocks([1, 3, 2, 1, 4, 1, 2, 5, 1]), 3));
test('the last element is never a peak', () =>
  assert.equal(maxDivisorBlocks([0, 1, 0, 1, 0, 1]), 2));
test('no peaks -> 0', () => assert.equal(maxDivisorBlocks([1, 2, 3]), 0));
test('single element -> 0', () => assert.equal(maxDivisorBlocks([5]), 0));
test('one peak -> 1 block', () => assert.equal(maxDivisorBlocks([1, 5, 1, 1, 1]), 1));
test('a plateau is not a peak', () => assert.equal(maxDivisorBlocks([1, 3, 3, 1]), 0));
test('large alternating input -> 25,000', () =>
  assert.equal(maxDivisorBlocks(Array.from({ length: 100000 }, (_, i) => i % 2)), 25000));
test('large rising input -> 0', () =>
  assert.equal(maxDivisorBlocks(Array.from({ length: 100000 }, (_, i) => i)), 0));

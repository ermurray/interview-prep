import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { bestDicePath } = await load<
  typeof import('../../prep-questions-5/medium/best-dice-path.ts')
>('medium', 'best-dice-path');

test('example: [3, -5, -10, 4, -1, 2] -> 9', () =>
  assert.equal(bestDicePath([3, -5, -10, 4, -1, 2]), 9));
test('two squares -> both counted', () => assert.equal(bestDicePath([-1, -1]), -2));
test('a gap of 7 forces one bad square', () =>
  assert.equal(bestDicePath([5, -100, -100, -100, -100, -100, -100, 5]), -90));
test('all positive -> visit every square', () =>
  assert.equal(bestDicePath([1, 2, 3, 4, 5, 6, 7, 8]), 36));
test('jumping over a run of negatives', () =>
  assert.equal(bestDicePath([0, 10, -50, -50, -50, -50, -50, -50, 0]), -40));
test('large input', () =>
  assert.equal(
    bestDicePath(Array.from({ length: 100000 }, (_, i) => (i % 7 === 3 ? 10000 : -10000))),
    -10000,
  ));

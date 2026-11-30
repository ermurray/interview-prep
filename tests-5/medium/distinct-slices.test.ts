import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { distinctSlices } = await load<
  typeof import('../../prep-questions-5/medium/distinct-slices.ts')
>('medium', 'distinct-slices');

test('example: 3, [1, 2, 1, 3] -> 8', () => assert.equal(distinctSlices(3, [1, 2, 1, 3]), 8));
test('all the same -> N', () => assert.equal(distinctSlices(0, [0, 0, 0]), 3));
test('single element', () => assert.equal(distinctSlices(5, [5]), 1));
test('all different -> N(N + 1) / 2', () => assert.equal(distinctSlices(4, [0, 1, 2, 3, 4]), 15));
test('a repeat far back still shrinks the window', () =>
  assert.equal(distinctSlices(3, [1, 2, 3, 1]), 9));
test('large input with a repeating window', () =>
  assert.equal(
    distinctSlices(
      100,
      Array.from({ length: 100000 }, (_, i) => i % 100),
    ),
    9995050,
  ));
test('capped at 1,000,000,000', () =>
  assert.equal(
    distinctSlices(
      100000,
      Array.from({ length: 100000 }, (_, i) => i),
    ),
    1000000000,
  ));

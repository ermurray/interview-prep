import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { distinctAbsoluteValues } = await load<
  typeof import('../../prep-questions-5/medium/distinct-absolute-values.ts')
>('medium', 'distinct-absolute-values');

test('example: [-5, -3, -1, 0, 3, 6] -> 5', () =>
  assert.equal(distinctAbsoluteValues([-5, -3, -1, 0, 3, 6]), 5));
test('[-1, -1, 1, 1] -> 1', () => assert.equal(distinctAbsoluteValues([-1, -1, 1, 1]), 1));
test('single element', () => assert.equal(distinctAbsoluteValues([-7]), 1));
test('only zeros', () => assert.equal(distinctAbsoluteValues([0, 0, 0]), 1));
test('all negative', () => assert.equal(distinctAbsoluteValues([-4, -3, -3, -1]), 3));
test('all positive with duplicates', () =>
  assert.equal(distinctAbsoluteValues([1, 1, 2, 5, 5, 5]), 3));
test('extremes: -2,147,483,648 and 2,147,483,647 are different', () =>
  assert.equal(distinctAbsoluteValues([-2147483648, 2147483647]), 2));
test('the input is not changed', () => {
  const a = [-3, -2, 2, 3];
  distinctAbsoluteValues(a);
  assert.deepEqual(a, [-3, -2, 2, 3]);
});
test('large input: -50,000..49,999 -> 50,001', () =>
  assert.equal(distinctAbsoluteValues(Array.from({ length: 100000 }, (_, i) => i - 50000)), 50001));

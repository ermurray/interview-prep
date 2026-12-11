import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { sumToN } = await load<typeof import('../../prep-questions-6/recursion/01-sum-to-n.ts')>(
  'recursion',
  '01-sum-to-n',
);

test('example: 5 -> 15', () => assert.equal(sumToN(5), 15));
test('0 -> 0', () => assert.equal(sumToN(0), 0));
test('1 -> 1', () => assert.equal(sumToN(1), 1));
test('100 -> 5,050', () => assert.equal(sumToN(100), 5050));
test('5,000 -> 12,502,500 (recursion depth 5,000)', () => assert.equal(sumToN(5000), 12502500));

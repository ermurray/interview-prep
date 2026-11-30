import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { flagsOnPeaks } = await load<typeof import('../../prep-questions-5/hard/flags-on-peaks.ts')>(
  'hard',
  'flags-on-peaks',
);

test('example: [0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] -> 3', () =>
  assert.equal(flagsOnPeaks([0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0]), 3));
test('two peaks 2 apart -> 2', () => assert.equal(flagsOnPeaks([0, 1, 0, 1, 0]), 2));
test('one peak -> 1', () => assert.equal(flagsOnPeaks([0, 1, 0]), 1));
test('single element -> 0', () => assert.equal(flagsOnPeaks([1]), 0));
test('no peaks -> 0', () => assert.equal(flagsOnPeaks([1, 2, 3, 3, 2, 1]), 0));
test('large alternating input -> 632, fast', () => {
  const a = Array.from({ length: 400000 }, (_, i) => i % 2);
  const start = Date.now();
  assert.equal(flagsOnPeaks(a), 632);
  const ms = Date.now() - start;
  assert.ok(ms < 1000, `took ${ms}ms; K is at most about √N`);
});

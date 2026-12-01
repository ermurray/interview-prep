import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { editDistance } = await load<typeof import('../../prep-questions-6/dp/09-edit-distance.ts')>(
  'dp',
  '09-edit-distance',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test("example: 'horse', 'ros' -> 3", () => assert.equal(editDistance('horse', 'ros'), 3));
test("'intention', 'execution' -> 5", () =>
  assert.equal(editDistance('intention', 'execution'), 5));
test("'', 'abc' -> 3 (three inserts)", () => assert.equal(editDistance('', 'abc'), 3));
test("'abc', '' -> 3 (three deletes)", () => assert.equal(editDistance('abc', ''), 3));
test('same strings -> 0', () => assert.equal(editDistance('same', 'same'), 0));
test("one replace: 'cat', 'cut' -> 1", () => assert.equal(editDistance('cat', 'cut'), 1));
test("'kitten', 'sitting' -> 3", () => assert.equal(editDistance('kitten', 'sitting'), 3));
test('1,000 x 1,000 in O(N × M)', () => {
  const a = 'ab'.repeat(500);
  const b = 'ba'.repeat(500);
  assert.equal(
    timed(1000, 'fill a table of prefix answers', () => editDistance(a, b)),
    2,
  );
});

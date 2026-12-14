import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { nQueens } = await load<typeof import('../../prep-questions-6/backtracking/08-n-queens.ts')>(
  'backtracking',
  '08-n-queens',
);

test('example: 4 -> 2', () => assert.equal(nQueens(4), 2));
test('1 -> 1', () => assert.equal(nQueens(1), 1));
test('2 -> 0', () => assert.equal(nQueens(2), 0));
test('3 -> 0', () => assert.equal(nQueens(3), 0));
test('5 -> 10', () => assert.equal(nQueens(5), 10));
test('6 -> 4', () => assert.equal(nQueens(6), 4));
test('8 -> 92', () => assert.equal(nQueens(8), 92));
test('10 -> 724, pruning early', () => {
  const start = Date.now();
  assert.equal(nQueens(10), 724);
  const ms = Date.now() - start;
  assert.ok(ms < 1000, `took ${ms}ms; check each row as you place it instead of whole boards`);
});

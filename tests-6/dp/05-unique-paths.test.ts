import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { uniquePaths } = await load<typeof import('../../prep-questions-6/dp/05-unique-paths.ts')>(
  'dp',
  '05-unique-paths',
);

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

const empty = (r: number, c: number): number[][] =>
  Array.from({ length: r }, () => new Array<number>(c).fill(0));

test('example: 3 x 3 with the centre blocked -> 2', () =>
  assert.equal(
    uniquePaths([
      [0, 0, 0],
      [0, 1, 0],
      [0, 0, 0],
    ]),
    2,
  ));
test('3 x 3 empty -> 6', () => assert.equal(uniquePaths(empty(3, 3)), 6));
test('1 x 1 -> 1', () => assert.equal(uniquePaths([[0]]), 1));
test('start blocked -> 0', () =>
  assert.equal(
    uniquePaths([
      [1, 0],
      [0, 0],
    ]),
    0,
  ));
test('end blocked -> 0', () =>
  assert.equal(
    uniquePaths([
      [0, 0],
      [0, 1],
    ]),
    0,
  ));
test('one row -> 1', () => assert.equal(uniquePaths([[0, 0, 0, 0]]), 1));
test('a wall cuts every path -> 0', () =>
  assert.equal(
    uniquePaths([
      [0, 0, 1],
      [0, 1, 0],
      [1, 0, 0],
    ]),
    0,
  ));
test('the input is not changed', () => {
  const g = empty(2, 2);
  uniquePaths(g);
  assert.deepEqual(g, empty(2, 2));
});
test('100 x 100 empty -> 690,285,631 (mod 1,000,000,007)', () =>
  assert.equal(
    timed(200, 'count paths into each cell from the one above and the one to the left', () =>
      uniquePaths(empty(100, 100)),
    ),
    690285631,
  ));

import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { shortestPath } = await load<
  typeof import('../../prep-questions-6/searching/07-shortest-path-grid.ts')
>('searching', '07-shortest-path-grid');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example: 3 x 3 maze -> 4', () => assert.equal(shortestPath(['..#', '#..', '#..']), 4));
test('1 x 1 -> 0', () => assert.equal(shortestPath(['.']), 0));
test('start blocked -> -1', () => assert.equal(shortestPath(['#.', '..']), -1));
test('end blocked -> -1', () => assert.equal(shortestPath(['..', '.#']), -1));
test('no way through -> -1', () => assert.equal(shortestPath(['.#.', '##.', '...']), -1));
test('the shortest path, not the first one found', () =>
  assert.equal(shortestPath(['.....', '.###.', '.....', '.###.', '.....']), 8));
test('a winding path -> 13', () =>
  assert.equal(shortestPath(['.#...', '.#.#.', '.#.#.', '...#.']), 13));
test('the input is not changed', () => {
  const g = ['..#', '#..', '#..'];
  shortestPath(g);
  assert.deepEqual(g, ['..#', '#..', '#..']);
});
test('1,000 x 1,000 open grid -> 1,998 in O(cells)', () => {
  const g = new Array<string>(1000).fill('.'.repeat(1000));
  timed(3000, 'visit each cell once, marking it seen when it is added to the queue', () =>
    assert.equal(shortestPath(g), 1998),
  );
});

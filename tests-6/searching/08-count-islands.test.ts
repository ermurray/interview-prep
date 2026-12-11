import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { countIslands } = await load<
  typeof import('../../prep-questions-6/searching/08-count-islands.ts')
>('searching', '08-count-islands');

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

test('example -> 3', () => assert.equal(countIslands(['11000', '11000', '00100', '00011']), 3));
test('one big island', () => assert.equal(countIslands(['11110', '11010', '11000', '00000']), 1));
test('all water -> 0', () => assert.equal(countIslands(['000', '000']), 0));
test('[] -> 0', () => assert.equal(countIslands([]), 0));
test('diagonals do not connect', () => assert.equal(countIslands(['101', '010', '101']), 5));
test('a ring is one island', () => assert.equal(countIslands(['111', '101', '111']), 1));
test('the input is not changed', () => {
  const g = ['110', '011'];
  countIslands(g);
  assert.deepEqual(g, ['110', '011']);
});
test('1,000 x 1,000 all land -> 1 (deep recursion overflows the stack)', () => {
  const g = new Array<string>(1000).fill('1'.repeat(1000));
  timed(3000, 'visit each cell once', () => assert.equal(countIslands(g), 1));
});
test('1,000 x 1,000 checkerboard -> 500,000', () => {
  const g = Array.from({ length: 1000 }, (_, r) => (r % 2 === 0 ? '10' : '01').repeat(500));
  timed(3000, 'visit each cell once', () => assert.equal(countIslands(g), 500000));
});
test('a long snake -> 1', () => {
  const g = Array.from({ length: 999 }, (_, r) => {
    if (r % 2 === 0) return '1'.repeat(1000);
    return r % 4 === 1 ? `${'0'.repeat(999)}1` : `1${'0'.repeat(999)}`;
  });
  timed(3000, 'visit each cell once', () => assert.equal(countIslands(g), 1));
});

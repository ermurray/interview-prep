import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { wordSearch } = await load<
  typeof import('../../prep-questions-6/backtracking/07-word-search.ts')
>('backtracking', '07-word-search');

const board = (): string[][] => [
  ['A', 'B', 'C', 'E'],
  ['S', 'F', 'C', 'S'],
  ['A', 'D', 'E', 'E'],
];

test("example: 'ABCCED' -> true", () => assert.equal(wordSearch(board(), 'ABCCED'), true));
test("'SEE' -> true", () => assert.equal(wordSearch(board(), 'SEE'), true));
test("'ABCB' -> false (a cell can't be used twice)", () =>
  assert.equal(wordSearch(board(), 'ABCB'), false));
test('one letter that is there -> true', () => assert.equal(wordSearch(board(), 'F'), true));
test('one letter that is not there -> false', () => assert.equal(wordSearch(board(), 'Z'), false));
test('no diagonal moves', () => assert.equal(wordSearch(board(), 'AF'), false));
test('needs to back up from a wrong first path', () =>
  assert.equal(
    wordSearch(
      [
        ['A', 'A', 'A'],
        ['A', 'A', 'B'],
      ],
      'AAAAAB',
    ),
    true,
  ));
test('word longer than the board -> false', () => assert.equal(wordSearch([['A']], 'AA'), false));
test('the board is left as it was', () => {
  const b = board();
  wordSearch(b, 'ABCCED');
  wordSearch(b, 'ABCB');
  assert.deepEqual(b, board());
});
test('a word whose last letter is not on the board -> false', () => {
  const b = Array.from({ length: 6 }, () => new Array<string>(6).fill('A'));
  const start = Date.now();
  assert.equal(wordSearch(b, `${'A'.repeat(15)}B`), false);
  const ms = Date.now() - start;
  assert.ok(ms < 5000, `took ${ms}ms`);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { longestCommonSubsequence } = await load<
  typeof import('../../prep-questions-6/dp/07-lcs.ts')
>('dp', '07-lcs');

const timed = <R>(limit: number, hint: string, fn: () => R): R => {
  const start = Date.now();
  const result = fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
  return result;
};

test("example: 'abcde', 'ace' -> 3", () =>
  assert.equal(longestCommonSubsequence('abcde', 'ace'), 3));
test("'abc', 'abc' -> 3", () => assert.equal(longestCommonSubsequence('abc', 'abc'), 3));
test("'abc', 'def' -> 0", () => assert.equal(longestCommonSubsequence('abc', 'def'), 0));
test('empty string -> 0', () => assert.equal(longestCommonSubsequence('', 'abc'), 0));
test('not a substring: gaps are allowed', () =>
  assert.equal(longestCommonSubsequence('axbycz', 'abc'), 3));
test("order matters: 'abc', 'cba' -> 1", () =>
  assert.equal(longestCommonSubsequence('abc', 'cba'), 1));
test('2,000 x 2,000 -> 1,333 in O(N × M)', () => {
  const a = Array.from({ length: 2000 }, (_, i) => 'abcd'[(i * i + 3 * i) % 4]).join('');
  const b = Array.from({ length: 2000 }, (_, i) => 'abcd'[(i * 7 + Math.floor(i / 3)) % 4]).join(
    '',
  );
  assert.equal(
    timed(2000, 'fill a table of prefix answers instead of recursing on every split', () =>
      longestCommonSubsequence(a, b),
    ),
    1333,
  );
});

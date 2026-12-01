import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { generateParentheses } = await load<
  typeof import('../../prep-questions-6/backtracking/06-generate-parentheses.ts')
>('backtracking', '06-generate-parentheses');

const balanced = (s: string): boolean => {
  let open = 0;
  for (const c of s) {
    open += c === '(' ? 1 : -1;
    if (open < 0) return false;
  }
  return open === 0;
};

test('example: 3 -> 5 strings', () =>
  assert.deepEqual(generateParentheses(3).toSorted(), [
    '((()))',
    '(()())',
    '(())()',
    '()(())',
    '()()()',
  ]));
test("0 -> ['']", () => assert.deepEqual(generateParentheses(0), ['']));
test("1 -> ['()']", () => assert.deepEqual(generateParentheses(1), ['()']));
test('2 -> 2 strings', () => assert.deepEqual(generateParentheses(2).toSorted(), ['(())', '()()']));
test('10 -> 16,796 distinct balanced strings', () => {
  const r = generateParentheses(10);
  assert.equal(r.length, 16796);
  assert.equal(new Set(r).size, r.length, 'the result contains duplicates');
  assert.ok(r.every((s) => s.length === 20 && balanced(s)));
});

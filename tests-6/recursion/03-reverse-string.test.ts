import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { reverseString } = await load<
  typeof import('../../prep-questions-6/recursion/03-reverse-string.ts')
>('recursion', '03-reverse-string');

test("example: 'abc' -> 'cba'", () => assert.equal(reverseString('abc'), 'cba'));
test("'' -> ''", () => assert.equal(reverseString(''), ''));
test("one character: 'x' -> 'x'", () => assert.equal(reverseString('x'), 'x'));
test("'hello world' -> 'dlrow olleh'", () =>
  assert.equal(reverseString('hello world'), 'dlrow olleh'));
test('palindrome stays the same', () => assert.equal(reverseString('racecar'), 'racecar'));
test('length 5,000', () => {
  const s = 'ab'.repeat(2500);
  assert.equal(reverseString(s), 'ba'.repeat(2500));
});

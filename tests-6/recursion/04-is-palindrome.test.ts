import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { isPalindrome } = await load<
  typeof import('../../prep-questions-6/recursion/04-is-palindrome.ts')
>('recursion', '04-is-palindrome');

test("example: 'racecar' -> true", () => assert.equal(isPalindrome('racecar'), true));
test("'hello' -> false", () => assert.equal(isPalindrome('hello'), false));
test("'' -> true", () => assert.equal(isPalindrome(''), true));
test('one character -> true', () => assert.equal(isPalindrome('a'), true));
test('ignores case', () => assert.equal(isPalindrome('Abba'), true));
test("ignores spaces and punctuation: 'A man, a plan, a canal: Panama' -> true", () =>
  assert.equal(isPalindrome('A man, a plan, a canal: Panama'), true));
test("'race a car' -> false", () => assert.equal(isPalindrome('race a car'), false));
test('digits count: "12321" -> true, "123" -> false', () => {
  assert.equal(isPalindrome('12321'), true);
  assert.equal(isPalindrome('123'), false);
});
test('only punctuation -> true (nothing left to compare)', () =>
  assert.equal(isPalindrome('.,!'), true));

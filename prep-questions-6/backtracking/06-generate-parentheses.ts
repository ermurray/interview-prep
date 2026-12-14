// Series 6 · backtracking 06 Generate parentheses
// Difficulty: Medium · Suggested time: 30 minutes
//
// Given N, return every string of N pairs of parentheses that is balanced (every '(' is closed by a
// later ')', and no ')' comes before its '('). The strings can be in any order.
//
// For example:
//   - given N = 3, the function should return '((()))', '(()())', '(())()', '()(())', '()()()';
//   - given N = 1, the function should return ['()'];
//   - given N = 0, the function should return [''].
//
// Assumptions:
//   - N is within the range [0..10].
//
// Target: proportional to the number of balanced strings (16,796 for N = 10). Building all 2^(2N)
// strings and filtering out the unbalanced ones is far slower.
//
// Concept: only take steps that keep the string valid, so every finished string is already
// balanced. Track how many '(' and ')' you have used. You may add '(' while you have used fewer than
// N. You may add ')' only while there are more '(' than ')' so far (there is something to close).
// When the string has length 2N, save it. Strings are immutable, so passing s + '(' to the next call
// needs no undo step: each call gets its own string.
//
// example input: 3
// example output: ['((()))', '(()())', '(())()', '()(())', '()()()']

const generateParentheses = (n: number): string[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { generateParentheses };

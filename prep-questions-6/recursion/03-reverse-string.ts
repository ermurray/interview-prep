// Series 6 · recursion 03 Reverse a string
// Difficulty: Easy · Suggested time: 15 minutes
//
// Given a string S, return it reversed, using recursion (no loops, no split/reverse/join).
//
// For example:
//   - given S = 'abc', the function should return 'cba';
//   - given S = '', the function should return ''.
//
// Assumptions:
//   - the length of S is within the range [0..5,000].
//
// Target: O(N) calls.
//
// Concept: think about how a reversed string is built from a smaller reversed string. The reverse
// of 'abc' is the reverse of 'bc' followed by 'a'; or, the last character followed by the reverse of
// everything before it. Either split works. The base case is the empty string (or one character),
// which is its own reverse. Recursing on an index (position i) instead of slicing a new shorter
// string each time avoids copying the string on every call.
//
// example input: 'abc'
// example output: 'cba'

const reverseString = (s: string): string => {
  // your solution here
  throw new Error('Not implemented');
};

export { reverseString };

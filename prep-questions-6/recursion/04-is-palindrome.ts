// Series 6 · recursion 04 Is palindrome
// Difficulty: Easy · Suggested time: 20 minutes
// Builds on: recursion/03
//
// A palindrome reads the same forwards and backwards. Given a string S, return true if it is a
// palindrome when you ignore case and every character that is not a letter (a-z) or digit (0-9),
// and false otherwise. Use recursion for the comparison.
//
// For example:
//   - given S = 'racecar', the function should return true;
//   - given S = 'A man, a plan, a canal: Panama', the function should return true;
//   - given S = 'race a car', the function should return false;
//   - given S = '', the function should return true.
//
// Assumptions:
//   - the length of S is within the range [0..5,000].
//
// Target: O(N) time.
//
// Concept: a string is a palindrome if its first and last characters match AND the part between
// them is a palindrome. That inner part is a smaller copy of the same question. The base case is a
// string of length 0 or 1, which is always a palindrome. Use two indexes (left and right) that move
// towards each other instead of building new strings. Clean the string once, before recursing, so the
// recursion only compares characters. && short-circuits: once a pair doesn't match, the deeper calls
// never run.
//
// example input: 'racecar'
// example output: true

const isPalindrome = (s: string): boolean => {
  // your solution here
  throw new Error('Not implemented');
};

export { isPalindrome };

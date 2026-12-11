// Series 6 · dp 07 Longest common subsequence
// Difficulty: Hard · Suggested time: 40 minutes
// Builds on: dp/05
//
// A subsequence keeps some characters of a string in their original order, possibly with gaps:
// 'ace' is a subsequence of 'abcde', but 'aec' is not. Given strings A and B, return the length of the
// longest string that is a subsequence of both.
//
// For example:
//   - given A = 'abcde', B = 'ace', the function should return 3 ('ace');
//   - given A = 'abc', B = 'def', the function should return 0;
//   - given A = 'abc', B = 'cba', the function should return 1.
//
// Assumptions:
//   - A and B each have between 0 and 2,000 characters.
//
// Target: O(|A| × |B|) time, O(|B|) space.
//
// Concept: DP on two strings, using prefixes. Let L[i][j] = the answer for the first i characters of
// A and the first j characters of B. Look at the last character of each prefix. If they are equal, it
// can end the common subsequence: L[i][j] = L[i - 1][j - 1] + 1. If not, at least one of them is not
// used, so drop one or the other and keep the better: L[i][j] = max(L[i - 1][j], L[i][j - 1]). An
// empty prefix has answer 0 (the base cases: row 0 and column 0). The answer is L[|A|][|B|]. Picture it
// as the unique-paths grid with strings along the edges; again, each row only needs the row above.
//
// example input: 'abcde', 'ace'
// example output: 3

const longestCommonSubsequence = (a: string, b: string): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { longestCommonSubsequence };

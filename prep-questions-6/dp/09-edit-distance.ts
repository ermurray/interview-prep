// Series 6 · dp 09 Edit distance
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: dp/07
//
// Given strings A and B, return the fewest single-character edits that turn A into B. An edit is
// inserting a character, deleting a character, or replacing one character with another.
//
// For example:
//   - given A = 'horse', B = 'ros', the function should return 3
//     (replace h with r, delete r, delete e);
//   - given A = 'kitten', B = 'sitting', the function should return 3;
//   - given A = '', B = 'abc', the function should return 3.
//
// Assumptions:
//   - A and B each have between 0 and 1,000 characters.
//
// Target: O(|A| × |B|) time, O(|B|) space.
//
// Concept: the same prefix table as longest common subsequence, with three choices instead of two.
// D[i][j] = the edits to turn the first i characters of A into the first j characters of B. If the last
// characters match, no edit is needed for them: D[i][j] = D[i - 1][j - 1]. Otherwise take the cheapest
// of: replace (D[i - 1][j - 1] + 1), delete from A (D[i - 1][j] + 1), insert into A (D[i][j - 1] + 1).
// The base cases are different here: turning i characters into the empty string takes i deletes
// (column 0), and turning the empty string into j characters takes j inserts (row 0). This is the
// algorithm behind spell-checkers and diff tools.
//
// example input: 'horse', 'ros'
// example output: 3

const editDistance = (a: string, b: string): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { editDistance };

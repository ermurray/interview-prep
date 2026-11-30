// Series 5 · 1.11 Best dice path
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: dynamic programming over a sliding window of previous answers.)
//
// A board game has N squares in a row, numbered 0 to N - 1, and each square holds a number A[i]. A
// token starts on square 0. On each turn you roll a die and move forward 1 to 6 squares; you may assume
// the die can show any number you need, but you cannot move past square N - 1. The game ends when the
// token reaches square N - 1. Your score is the sum of the numbers on every square the token stood on,
// including the first and last.
//
// For example, for A = [3, -5, -10, 4, -1, 2]:
//   - moving 0 -> 3 -> 5 scores 3 + 4 + 2 = 9, the best possible;
//   - moving 0 -> 3 -> 4 -> 5 scores 3 + 4 - 1 + 2 = 8.
//
// Write a function:
//
//   bestDicePath(A)
//
// that, given an array A of N integers, returns the maximal possible score.
//
// For example:
//   - given A = [3, -5, -10, 4, -1, 2], the function should return 9, as explained above;
//   - given A = [-1, -1], the function should return -2;
//   - given A = [5, -100, -100, -100, -100, -100, -100, 5], the function should return -90 (no single
//     move covers 7 squares, so one -100 must be visited).
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [2..100,000];
//   - each element of array A is an integer within the range [-10,000..10,000].
//
// Target: O(N) time. Pattern: best[i] = A[i] + max(best[i - 1], ..., best[i - 6]). Greedy (always taking
// the best-looking next square) is wrong; trying every path is exponential.
//
// example input: [3, -5, -10, 4, -1, 2]
// example output: 9

const bestDicePath = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { bestDicePath };

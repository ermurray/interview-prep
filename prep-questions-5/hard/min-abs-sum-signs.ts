// Series 5 · 1.16 Minimal absolute sum with signs
// Difficulty: Hard · Suggested time: 60 minutes
// (New in series 5. Concept: subset-sum DP, made fast by grouping equal values. Compare series 2
// hard/coin-ways.)
//
// An array A of N integers is given. Choose a sign, +1 or -1, for every element. The value is the absolute
// value of the signed sum:
//   |S[0] * A[0] + S[1] * A[1] + ... + S[N - 1] * A[N - 1]|
//
// For example, for A = [3, 1, 4, 2, 2] the signs (+, +, -, +, -) give |3 + 1 - 4 + 2 - 2| = 0, which is the
// smallest possible.
//
// Write a function:
//
//   minAbsSumSigns(A)
//
// that, given an array A of N integers, returns the minimal possible value. For an empty array, return 0.
//
// For example:
//   - given A = [3, 1, 4, 2, 2], the function should return 0, as explained above;
//   - given A = [10, 3], the function should return 7;
//   - given A = [-100, 1, 1], the function should return 98.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..20,000];
//   - each element of array A is an integer within the range [-100..100].
//
// Target: O(101 * total) time, where total = sum of |A[i]| <= 2,000,000 (about 100 million simple
// steps). Signs make negatives irrelevant: work with absolute values, then find the reachable subset sum
// closest to half the total. Trap: a plain subset-sum DP over all N elements is O(N * total), about 40
// billion steps. There are only 101 distinct values, so count them and handle each value's copies
// together.
//
// example input: [3, 1, 4, 2, 2]
// example output: 0

const minAbsSumSigns = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { minAbsSumSigns };

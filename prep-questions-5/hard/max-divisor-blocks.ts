// Series 5 · 1.13 Blocks with peaks
// Difficulty: Hard · Suggested time: 60 minutes
// (New in series 5. Concept: trying only the divisors of N, with prefix sums to check each one fast.)
//
// An array A of N integers is given. A peak is an index i with 0 < i < N - 1 and
// A[i - 1] < A[i] > A[i + 1] (the first and last elements are never peaks).
//
// You want to cut A into K blocks of equal length (so K must divide N), such that every block contains at
// least one peak.
//
// For example, for A = [1, 3, 2, 1, 4, 1, 2, 5, 1] (N = 9) the peaks are at indices 1, 4 and 7:
//   - K = 3 works: blocks [1, 3, 2], [1, 4, 1] and [2, 5, 1] each contain one peak;
//   - K = 9 does not: blocks of length 1 would all need to be peaks.
// The answer is 3.
//
// Write a function:
//
//   maxDivisorBlocks(A)
//
// that, given an array A of N integers, returns the maximal number of blocks K, or 0 if A has no peaks.
//
// For example:
//   - given A = [1, 3, 2, 1, 4, 1, 2, 5, 1], the function should return 3, as explained above;
//   - given A = [0, 1, 0, 1, 0, 1], the function should return 2 (with K = 3 the last block [0, 1] has no
//     peak, because index 5 is the last element);
//   - given A = [1, 2, 3], the function should return 0.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..100,000];
//   - each element of array A is an integer within the range [0..1,000,000,000].
//
// Target: O(N log log N) time. Pattern: prefix-count the peaks; for each divisor K of N (largest first),
// check each block with one subtraction. N has few divisors, so this is fast.
//
// example input: [1, 3, 2, 1, 4, 1, 2, 5, 1]
// example output: 3

const maxDivisorBlocks = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { maxDivisorBlocks };

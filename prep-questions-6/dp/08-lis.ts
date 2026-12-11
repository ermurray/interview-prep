// Series 6 · dp 08 Longest increasing subsequence
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: dp/07, searching/04
//
// Given an array NUMS, return the length of the longest strictly increasing subsequence (elements in
// their original order, possibly with gaps, each larger than the one before). Do not change NUMS.
//
// For example:
//   - given [10, 9, 2, 5, 3, 7, 101, 18], the function should return 4 (for example 2, 3, 7, 18);
//   - given [7, 7, 7, 7], the function should return 1;
//   - given [], the function should return 0.
//
// Assumptions:
//   - NUMS has between 0 and 100,000 elements, each within the range [-10^9..10^9].
//
// Target: O(N log N) time.
//
// Concept: two levels. The O(N²) DP: ending[i] = the longest increasing subsequence that ends at
// element i = 1 + the largest ending[j] over earlier j with NUMS[j] < NUMS[i]. That is correct, but
// 100,000² steps is too slow. The faster idea keeps, for every length L, the smallest value that any
// increasing subsequence of length L can end with ("tails"). Smaller tails are better, because they
// leave more room to extend. The tails list is always increasing, so for each new value x you
// binary-search for the first tail that is >= x and replace it with x (or append x if every tail is
// smaller, which makes a longer subsequence). The length of tails at the end is the answer. The tails
// themselves are not one real subsequence; only their count matters.
//
// example input: [10, 9, 2, 5, 3, 7, 101, 18]
// example output: 4

const longestIncreasingSubsequence = (nums: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { longestIncreasingSubsequence };

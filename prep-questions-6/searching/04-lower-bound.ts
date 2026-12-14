// Series 6 · searching 04 Insert position (lower bound)
// Difficulty: Medium · Suggested time: 20 minutes
// Builds on: searching/03
//
// Given an array SORTED in ascending order and a TARGET, return the index where TARGET would be
// inserted to keep the array sorted, placing it before any equal values. That is the index of the first
// element >= TARGET, or SORTED.length if there is none.
//
// For example:
//   - given [1, 3, 5, 6] and TARGET = 5, the function should return 2;
//   - given [1, 3, 5, 6] and TARGET = 2, the function should return 1;
//   - given [1, 3, 5, 6] and TARGET = 7, the function should return 4;
//   - given [1, 2, 2, 2, 3] and TARGET = 2, the function should return 1.
//
// Assumptions:
//   - SORTED has between 0 and 1,000,000 elements, in ascending order.
//
// Target: O(log N) time.
//
// Concept: lower bound is the most useful form of binary search, because it always has an answer.
// Search a half-open range [lo, hi) starting at [0, N): the answer can be N itself, which is why hi
// starts at N, not N - 1. If SORTED[mid] < TARGET, the answer is after mid (lo = mid + 1); otherwise mid
// itself might be the answer (hi = mid). The loop ends when lo === hi, and that is the answer. It answers
// "is it there?" (check the element at the answer), "how many are smaller?" (the answer itself) and
// "where does it go?". The fast longest increasing subsequence (dp/08) uses exactly this search.
//
// example input: [1, 3, 5, 6], 5
// example output: 2

const lowerBound = (sorted: number[], target: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { lowerBound };

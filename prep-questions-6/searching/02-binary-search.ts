// Series 6 · searching 02 Binary search
// Difficulty: Easy · Suggested time: 25 minutes
// Builds on: searching/01
//
// Given an array SORTED in ascending order and a TARGET, return an index where SORTED holds TARGET,
// or -1 if it is not there. If TARGET appears more than once, any of its indexes is fine. Do not use
// indexOf, lastIndexOf, includes or findIndex (the tests switch them off).
//
// For example:
//   - given [1, 3, 5, 7, 9, 11] and TARGET = 7, the function should return 3;
//   - given [1, 3, 5, 7] and TARGET = 4, the function should return -1.
//
// Assumptions:
//   - SORTED has between 0 and 1,000,000 elements, in ascending order.
//
// Target: O(log N) time per search: about 20 steps for a million elements.
//
// Concept: because the array is sorted, one comparison rules out half of it. Keep a range [lo, hi]
// where TARGET could still be. Look at the middle element: if it is TARGET, you are done; if it is
// smaller, TARGET can only be to its right (lo = mid + 1); if bigger, only to its left (hi = mid - 1).
// When the range is empty (lo > hi), TARGET is not there. The details are where bugs live, so decide
// them on purpose: is hi inclusive or exclusive, does the loop run while lo <= hi or lo < hi, and does
// every branch shrink the range (otherwise it loops forever)? (lo + hi) >> 1 is a quick integer middle.
//
// example input: [1, 3, 5, 7, 9, 11], 7
// example output: 3

const binarySearch = (sorted: number[], target: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { binarySearch };

// Series 6 · sorting 04 Merge sort
// Difficulty: Medium · Suggested time: 35 minutes
// Builds on: recursion/06, sorting/03
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [10, 9, 100, 1], the function should return [1, 9, 10, 100].
//
// Assumptions:
//   - ARR has between 0 and 200,000 elements, each a finite number.
//
// Target: O(N log N) time on every input, O(N) extra space.
//
// Concept: divide and conquer. An array of 0 or 1 elements is already sorted (the base case).
// Otherwise split it in half, sort each half with the same function, and merge the two sorted halves:
// keep a pointer at the front of each, repeatedly take the smaller front value, and when one half runs
// out, copy the rest of the other. Merging is O(N), and halving gives log N levels of merging, so the
// total is O(N log N) whatever the input looks like. Taking from the left half when values are equal
// (<=) keeps equal elements in their original order, which makes merge sort "stable".
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const mergeSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { mergeSort };

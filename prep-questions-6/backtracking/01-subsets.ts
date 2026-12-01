// Series 6 · backtracking 01 Subsets
// Difficulty: Easy · Suggested time: 25 minutes
// Builds on: recursion/08
//
// Given an array NUMS of distinct integers, return every subset of it (the power set), including
// the empty set and NUMS itself. The subsets can be in any order, and so can the numbers inside each
// subset. Do not change NUMS.
//
// For example:
//   - given [1, 2, 3], the function should return the 8 subsets
//     [], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3];
//   - given [], the function should return [[]].
//
// Assumptions:
//   - NUMS has between 0 and 15 distinct elements.
//
// Target: O(N × 2^N) time (there are 2^N subsets, each up to N long).
//
// Concept: backtracking builds answers one decision at a time. For subsets, each element gets one
// yes/no decision: is it in the subset or not? Walk the elements in order, and at element i try both
// branches: leave it out and go on to i + 1, then put it in (push it onto a "current" list), go on to
// i + 1, and take it back out (pop) so the list is as it was. When i reaches the end, every element
// has been decided and "current" is one complete subset: save a copy (current keeps changing). Those
// three moves, choose, explore, undo, are the whole pattern; the next questions in this folder reuse it.
//
// example input: [1, 2, 3]
// example output: [[], [1], [2], [3], [1, 2], [1, 3], [2, 3], [1, 2, 3]]

const subsets = (nums: number[]): number[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { subsets };

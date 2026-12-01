// Series 6 · backtracking 02 Permutations
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: backtracking/01
//
// Given an array NUMS of distinct integers, return every ordering (permutation) of it, in any
// order. Do not change NUMS.
//
// For example:
//   - given [1, 2, 3], the function should return the 6 permutations
//     [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1];
//   - given [], the function should return [[]].
//
// Assumptions:
//   - NUMS has between 0 and 8 distinct elements.
//
// Target: O(N × N!) time (N! permutations, each N long).
//
// Concept: fill the positions one at a time. For the next position, try every element that is not
// used yet: mark it used and push it (choose), fill the remaining positions (explore), then pop it and
// unmark it (undo) so the next element can take this position instead. When the current list is as
// long as NUMS, it is a complete permutation: save a copy. A boolean "used" array, one slot per index,
// answers "is this one taken?" in O(1). Draw the tree for [1, 2, 3]: three choices at the first level,
// two under each, one under those: 3 × 2 × 1 = 6 leaves.
//
// example input: [1, 2, 3]
// example output: [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]]

const permutations = (nums: number[]): number[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { permutations };

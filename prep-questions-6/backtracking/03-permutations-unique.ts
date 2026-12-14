// Series 6 · backtracking 03 Permutations with duplicates
// Difficulty: Medium · Suggested time: 35 minutes
// Builds on: backtracking/02
//
// Given an array NUMS of integers that may contain duplicates, return every distinct ordering of
// it, in any order, with no ordering listed twice. Do not change NUMS.
//
// For example:
//   - given [1, 1, 2], the function should return [1, 1, 2], [1, 2, 1], [2, 1, 1];
//   - given [2, 2, 2], the function should return [[2, 2, 2]].
//
// Assumptions:
//   - NUMS has between 0 and 10 elements.
//
// Target: proportional to the number of distinct permutations, not N!. Generating everything and
// removing duplicates with a Set works, but wastes most of its time on repeats.
//
// Concept: pruning, skipping a branch that can only produce answers you already have. Sort a copy
// of NUMS first so equal values sit next to each other. Then, at each position, two equal values are
// interchangeable: putting the first 1 or the second 1 here leads to the same results. The standard
// rule is to use equal values in their sorted order only: skip value i when it equals value i - 1 and
// value i - 1 is not currently used. That way each group of equal values is always placed left to
// right, and every distinct ordering is built exactly once.
//
// example input: [1, 1, 2]
// example output: [[1, 1, 2], [1, 2, 1], [2, 1, 1]]

const permutationsUnique = (nums: number[]): number[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { permutationsUnique };

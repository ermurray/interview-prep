// Series 6 · backtracking 05 Combination sum
// Difficulty: Medium · Suggested time: 35 minutes
// Builds on: backtracking/04
//
// Given an array CANDIDATES of distinct positive integers and a non-negative integer TARGET, return
// every combination of candidates that adds up to TARGET. Each candidate can be used any number of
// times. Write each combination in ascending order, and don't list the same combination twice (so
// [2, 2, 3] but not [2, 3, 2]). The combinations can be in any order. Do not change CANDIDATES.
//
// For example:
//   - given CANDIDATES = [2, 3, 6, 7] and TARGET = 7, the function should return [[2, 2, 3], [7]];
//   - given CANDIDATES = [2] and TARGET = 1, the function should return [];
//   - given TARGET = 0, the function should return [[]].
//
// Assumptions:
//   - CANDIDATES has between 1 and 30 elements, each within the range [1..200];
//   - TARGET is within the range [0..500], and there are at most 10,000 combinations.
//
// Target: proportional to the size of the search tree after pruning.
//
// Concept: the same "start index" trick as combinations, with one change: because a candidate can
// be reused, the next level starts at the same index i, not i + 1. Track how much of TARGET is left;
// when it reaches 0, save the combination. Sort a copy of the candidates first; then, as soon as a
// candidate is bigger than what is left, every candidate after it is too, so you can stop the loop
// there instead of trying them all. This is the same search coin change counts, but here you list the
// combinations instead of just counting them.
//
// example input: [2, 3, 6, 7], 7
// example output: [[2, 2, 3], [7]]

const combinationSum = (candidates: number[], target: number): number[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { combinationSum };

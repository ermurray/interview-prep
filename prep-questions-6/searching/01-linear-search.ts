// Series 6 · searching 01 Linear search
// Difficulty: Easy · Suggested time: 10 minutes
//
// Given an array ARR and a TARGET, return the index of the first element equal to TARGET (using
// ===), or -1 if there is none. Do not use indexOf, lastIndexOf, includes or findIndex (the tests
// switch them off).
//
// For example:
//   - given [4, 2, 7, 1] and TARGET = 7, the function should return 2;
//   - given [3, 1, 3] and TARGET = 3, the function should return 0;
//   - given [] and TARGET = 1, the function should return -1.
//
// Assumptions:
//   - ARR has between 0 and 100,000 elements.
//
// Target: O(N) time, O(1) space.
//
// Concept: check every element in turn, stopping at the first match. It works on any array, sorted
// or not, and nothing can do better on unsorted data: a value you haven't looked at could be the one.
// The early return is the important detail: on average a present value is found halfway through. This
// is what indexOf does internally. Note that === treats 0 and -0 as equal and NaN as equal to nothing.
//
// example input: [4, 2, 7, 1], 7
// example output: 2

const linearSearch = (arr: number[], target: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { linearSearch };

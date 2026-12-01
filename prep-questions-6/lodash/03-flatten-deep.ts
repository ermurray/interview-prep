// Series 6 · lodash 03 flattenDeep / flattenDepth
// Difficulty: Medium · Suggested time: 25 minutes
// Builds on: recursion/06
//
// Write two functions. Neither changes its input, and neither uses Array.prototype.flat or flatMap
// (the tests switch them off).
//   - flattenDeep(ARR): a new array with every nested array opened up, all the way down, so only
//     non-array values are left, in order. Empty arrays disappear.
//   - flattenDepth(ARR, DEPTH = 1): the same, but only open DEPTH levels; arrays deeper than that stay
//     as they are. DEPTH 0 returns a shallow copy.
//
// For example:
//   - flattenDeep([1, [2, [3, [4]], 5]]) should return [1, 2, 3, 4, 5];
//   - flattenDepth([1, [2, [3, [4]], 5]], 1) should return [1, 2, [3, [4]], 5];
//   - flattenDepth([1, [2, [3, [4]], 5]], 2) should return [1, 2, 3, [4], 5].
//
// Assumptions:
//   - at most 1,000,000 values in total and at most 1,000 levels deep.
//
// Target: O(total values) time.
//
// Concept: the nested-array recursion from recursion/06, now building a result. Walk the array; a
// non-array value goes into the result, and an array is walked the same way, one level deeper. Pass the
// depth that is left down with each call and stop opening arrays when it reaches 0. Then flattenDeep is
// flattenDepth with DEPTH = Infinity. For speed, push everything into ONE result array that the helper
// shares; returning a new array from every call and joining them with concat or spread copies the same
// values again at every level.
//
// example input: [1, [2, [3, [4]], 5]]
// example output: [1, 2, 3, 4, 5]

type NestedArray<T> = (T | NestedArray<T>)[];

const flattenDeep = (arr: NestedArray<unknown>): unknown[] => {
  // your solution here
  throw new Error('Not implemented');
};

const flattenDepth = (arr: NestedArray<unknown>, depth?: number): unknown[] => {
  // your solution here
  throw new Error('Not implemented');
};

export type { NestedArray };
export { flattenDeep, flattenDepth };

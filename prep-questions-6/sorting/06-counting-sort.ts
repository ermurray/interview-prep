// Series 6 · sorting 06 Counting sort
// Difficulty: Medium · Suggested time: 30 minutes
//
// Return a new array with the integers of ARR in ascending order. Do not change ARR, and do not
// compare elements with each other: count them (and do not use the built-in sort, which the tests
// switch off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [0, -5, 3, -1, 0], the function should return [-5, -1, 0, 0, 3].
//
// Assumptions:
//   - ARR has between 0 and 1,000,000 elements, each an integer within the range
//     [-1,000,000..1,000,000].
//
// Target: O(N + R) time, where R = max - min + 1 is the range of values.
//
// Concept: comparison sorts (every sort so far) can't beat O(N log N), but if the values are small
// integers you don't need to compare. Make an array of counters, one per possible value; walk ARR once,
// adding 1 to the counter for each value; then walk the counters in order and write each value out as
// many times as it was counted. Counters are indexed from 0, so shift every value by the minimum
// (value - min) to give negative numbers an index too. This only pays off when the range is not much
// bigger than N: sorting three numbers spread over a billion values would need a billion counters.
// A Uint32Array is a compact choice for the counters.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const countingSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { countingSort };

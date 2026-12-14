// Series 6 · searching 03 First and last position
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: searching/02
//
// Given an array SORTED in ascending order and a TARGET, return [first, last]: the first and last
// index where TARGET appears, or [-1, -1] if it does not appear. Do not use indexOf, lastIndexOf,
// includes or findIndex (the big test switches them off).
//
// For example:
//   - given [5, 7, 7, 8, 8, 10] and TARGET = 8, the function should return [3, 4];
//   - given [5, 7, 7, 8, 8, 10] and TARGET = 6, the function should return [-1, -1];
//   - given [4, 4, 4] and TARGET = 4, the function should return [0, 2].
//
// Assumptions:
//   - SORTED has between 0 and 1,000,000 elements, in ascending order; values may repeat many times.
//
// Target: O(log N) time, even when every element equals TARGET.
//
// Concept: binary search for a boundary instead of a value. Finding any 8 and then walking left and
// right to the ends of the run is O(N) when the run is long. Instead, search for the first index whose
// value is >= TARGET: when the middle is >= TARGET, the boundary is at mid or to its left (hi = mid);
// otherwise it is to the right (lo = mid + 1); stop when lo === hi. That is the first position. Run the
// same search for the first index whose value is > TARGET; one before it is the last position. Writing
// one helper with a flag for >= or > keeps both searches identical. searching/04 is this boundary
// search on its own.
//
// example input: [5, 7, 7, 8, 8, 10], 8
// example output: [3, 4]

const searchRange = (sorted: number[], target: number): [number, number] => {
  // your solution here
  throw new Error('Not implemented');
};

export { searchRange };

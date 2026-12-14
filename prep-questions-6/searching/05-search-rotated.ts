// Series 6 · searching 05 Search a rotated array
// Difficulty: Medium · Suggested time: 35 minutes
// Builds on: searching/02
//
// A sorted array of distinct values was rotated: some prefix was moved to the end, so
// [0, 1, 2, 4, 5, 6, 7] might become [4, 5, 6, 7, 0, 1, 2]. It may also not be rotated at all. Given
// such an array ARR and a TARGET, return the index of TARGET, or -1 if it is not there.
//
// For example:
//   - given [4, 5, 6, 7, 0, 1, 2] and TARGET = 0, the function should return 4;
//   - given [4, 5, 6, 7, 0, 1, 2] and TARGET = 3, the function should return -1;
//   - given [1, 2, 3, 4, 5] and TARGET = 4, the function should return 3.
//
// Assumptions:
//   - ARR has between 0 and 1,000,000 distinct elements.
//
// Target: O(log N) time.
//
// Concept: binary search still works when only part of the range is sorted. Pick the middle. At least
// one of the two halves, [lo, mid] or [mid, hi], must be in sorted order (the "drop" can only be in one
// of them), and you can tell which by comparing its ends: if ARR[lo] <= ARR[mid], the left half is
// sorted. For a sorted half you can check in O(1) whether TARGET lies between its ends. If it does,
// search that half; if not, search the other one. Either way, half the range is gone after each step.
//
// example input: [4, 5, 6, 7, 0, 1, 2], 0
// example output: 4

const searchRotated = (arr: number[], target: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { searchRotated };

// Series 6 · lodash 01 chunk
// Difficulty: Easy · Suggested time: 15 minutes
//
// Write chunk(ARR, SIZE): split ARR into new arrays of SIZE elements each, in order. The last chunk
// holds whatever is left, so it may be shorter. If SIZE is less than 1, return []. Do not change ARR.
//
// For example:
//   - chunk([1, 2, 3, 4, 5], 2) should return [[1, 2], [3, 4], [5]];
//   - chunk([1, 2, 3], 5) should return [[1, 2, 3]];
//   - chunk([], 3) should return [].
//
// Assumptions:
//   - ARR has between 0 and 1,000,000 elements; SIZE is an integer.
//
// Target: O(N) time.
//
// Concept: the first of the lodash-style helpers, small functions every codebase ends up writing.
// The skills are generic types and careful edges. chunk<T> works for an array of anything and
// returns T[][], so the caller keeps their types. Step through the array SIZE elements at a time and
// copy out each piece; the built-in slice never reads past the end of an array, so the short last
// chunk needs no special case. Guard the bad SIZE first: with SIZE 0 the loop would never advance.
//
// example input: [1, 2, 3, 4, 5], 2
// example output: [[1, 2], [3, 4], [5]]

const chunk = <T>(arr: T[], size: number): T[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { chunk };

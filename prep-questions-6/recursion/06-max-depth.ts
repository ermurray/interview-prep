// Series 6 · recursion 06 Max depth of a nested array
// Difficulty: Medium · Suggested time: 30 minutes
//
// A nested array holds numbers and other nested arrays, to any depth. Given one, return how deep
// it goes: an array with no arrays inside has depth 1, and each level of nesting adds 1. Empty arrays
// count as a level.
//
// For example:
//   - given [1, [2, [3]]], the function should return 3;
//   - given [1, 2, 3], the function should return 1;
//   - given [], the function should return 1;
//   - given [[], [[]]], the function should return 3.
//
// Assumptions:
//   - the nesting is at most 1,000 levels deep and the total number of elements is at most 100,000.
//
// Target: O(total elements) time.
//
// Concept: recursion over a tree. A nested array is a tree: each array is a node and its elements
// are its children. The depth of a node is 1 + the deepest of its children, and a number adds no
// depth. This is the "ask every child, combine their answers" pattern, the same one you use for the
// height of a binary tree or the size of a folder on disk. The base case is an array with no arrays
// inside it. Array.isArray tells an array from a number.
//
// example input: [1, [2, [3]]]
// example output: 3

type NestedArray<T> = (T | NestedArray<T>)[];

const maxDepth = (arr: NestedArray<number>): number => {
  // your solution here
  throw new Error('Not implemented');
};

export type { NestedArray };
export { maxDepth };

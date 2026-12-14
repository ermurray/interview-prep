// Series 6 · backtracking 09 Next permutation
// Difficulty: Hard · Suggested time: 40 minutes
// Builds on: backtracking/02
//
// The permutations of an array can be listed in dictionary (lexicographic) order: for [1, 2, 3]
// that is [1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]. Given an array NUMS,
// return a new array holding the permutation that comes right after it in that order. If NUMS is the
// last one (in descending order), wrap around and return the first one (ascending order). NUMS may
// contain duplicates. Do not change NUMS. Use no recursion and no sorting.
//
// For example:
//   - given [1, 2, 3], the function should return [1, 3, 2];
//   - given [3, 2, 1], the function should return [1, 2, 3];
//   - given [1, 1, 5], the function should return [1, 5, 1];
//   - given [1, 3, 5, 4, 2], the function should return [1, 4, 2, 3, 5].
//
// Assumptions:
//   - NUMS has between 0 and 1,000,000 elements.
//
// Target: O(N) time.
//
// Concept: change as little as possible, as far right as possible. 1. Scan from the right for the
// first position i where NUMS[i] < NUMS[i + 1]: that is the pivot. Everything right of it is in
// descending order, already its own last arrangement, so the pivot must grow. If there is no pivot,
// the whole array is descending: it is the last permutation. 2. Scan from the right again for the
// first value bigger than the pivot, and swap them; that is the smallest possible increase. 3. The part
// right of the pivot is still descending; reverse it to make it as small as possible (ascending).
// Reversing a descending run is the same as sorting it, so no sort is needed. Example:
// [1, 3, 5, 4, 2] -> pivot 3, swap with 4 -> [1, 4, 5, 3, 2] -> reverse the tail -> [1, 4, 2, 3, 5].
// Calling this in a loop, starting from the sorted array, lists every permutation without recursion.
//
// example input: [1, 2, 3]
// example output: [1, 3, 2]

const nextPermutation = (nums: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { nextPermutation };

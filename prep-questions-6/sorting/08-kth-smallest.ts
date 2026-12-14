// Series 6 · sorting 08 K-th smallest (quickselect)
// Difficulty: Hard · Suggested time: 40 minutes
// Builds on: sorting/05
//
// Given an array ARR and an integer K, return the K-th smallest value (K = 1 is the minimum, K = N
// the maximum; duplicates count separately, so in [1, 2, 2, 3] the 3rd smallest is 2). Do not change
// ARR, and do not sort it (the built-in sort is switched off in the tests).
//
// For example:
//   - given [3, 2, 1, 5, 6, 4] and K = 2, the function should return 2;
//   - given [3, 2, 3, 1, 2, 4, 5, 5, 6] and K = 4, the function should return 3.
//
// Assumptions:
//   - ARR has between 1 and 1,000,000 elements, each a finite number, and K is within [1..N];
//   - inputs include random, already sorted and all-equal arrays.
//
// Target: O(N) expected time. Sorting first is O(N log N); this finds one position without sorting
// the rest.
//
// Concept: quick sort, but only keep going on one side. Partition a copy around a random pivot into
// less / equal / greater. Now you know exactly which positions the equal part covers. If position K - 1
// is inside it, the pivot is the answer. If it is to the left, continue in the less part only; if to the
// right, the greater part only. Each step throws away a fraction of the array on average, so the total
// work is N + N/2 + N/4 + ... = O(N). It can be written as a loop that narrows a [lo, hi] range, with no
// recursion. The random pivot and three-way split matter for the same reasons as in quick sort.
//
// example input: [3, 2, 1, 5, 6, 4], 2
// example output: 2

const kthSmallest = (arr: number[], k: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { kthSmallest };

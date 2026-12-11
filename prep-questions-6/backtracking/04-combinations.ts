// Series 6 · backtracking 04 Combinations
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: backtracking/01
//
// Given integers N and K, return every way to choose K numbers from 1..N, where order does not
// matter (so [1, 2] and [2, 1] are the same combination). Write each combination in ascending order;
// the combinations themselves can be in any order.
//
// For example:
//   - given N = 4, K = 2, the function should return
//     [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4];
//   - given N = 5, K = 0, the function should return [[]].
//
// Assumptions:
//   - N is within the range [0..20] and K within [0..N].
//
// Target: O(K × C(N, K)) time, where C(N, K) = N! / (K! (N - K)!) is the number of combinations.
//
// Concept: a combination is a subset with exactly K elements, so this is subsets with a size limit.
// To avoid producing [2, 1] as well as [1, 2], only ever pick numbers larger than the last one you
// picked: pass a "start" value down, and the loop at each level tries start..N. Stop and save when
// the list has K numbers. Prune: if there are fewer numbers left than places still to fill, that
// branch can never finish, so don't try it (the loop can stop at N - (K - current length) + 1).
//
// example input: 4, 2
// example output: [[1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]]

const combinations = (n: number, k: number): number[][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { combinations };

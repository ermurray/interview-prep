// Series 6 · dp 04 House robber
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: dp/03
//
// A row of houses holds HOUSES[i] money each. You may take money from any houses, but never from two
// houses next to each other. Return the most money you can take. Do not change HOUSES.
//
// For example:
//   - given [1, 2, 3, 1], the function should return 4 (houses 0 and 2);
//   - given [2, 7, 9, 3, 1], the function should return 12 (houses 0, 2 and 4);
//   - given [2, 1, 1, 9], the function should return 11 (houses 0 and 3);
//   - given [], the function should return 0.
//
// Assumptions:
//   - HOUSES has between 0 and 100,000 elements, each within the range [0..10,000].
//
// Target: O(N) time, O(1) extra space.
//
// Concept: take-or-skip DP. Walking along the row, at each house you either take it or skip it. If
// you take house i, you must have skipped house i - 1, so the best is HOUSES[i] + best(i - 2). If you
// skip it, the best is just best(i - 1). best(i) is the larger of the two. Greedy rules such as "take
// every other house" or "take the biggest" fail on examples like [2, 1, 1, 9]; the recurrence tries
// both choices at every house without trying every combination. Two running values (best if this
// house was taken, best if it was skipped) are all the memory you need. Walk the houses with a loop:
// with 100,000 houses, a recursive version nests 100,000 calls deep and overflows the stack.
//
// example input: [2, 7, 9, 3, 1]
// example output: 12

const houseRobber = (houses: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { houseRobber };

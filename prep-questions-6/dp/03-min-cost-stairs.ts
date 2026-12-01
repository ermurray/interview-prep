// Series 6 · dp 03 Min-cost stairs
// Difficulty: Easy · Suggested time: 25 minutes
// Builds on: dp/02
//
// A staircase has N steps. COST[i] is what you pay when you stand on step i. You can start on step
// 0 or step 1, and from any step you can climb 1 or 2 steps. The top is just past the last step
// (position N). Return the minimum total cost to reach the top. Do not change COST.
//
// For example:
//   - given COST = [10, 15, 20], the function should return 15 (start on step 1, pay 15, climb 2);
//   - given COST = [1, 100, 1, 1, 1, 100, 1, 1, 100, 1], the function should return 6.
//
// Assumptions:
//   - COST has between 2 and 100,000 elements, each within the range [0..1,000].
//
// Target: O(N) time, O(1) extra space.
//
// Concept: the first DP where you choose. Define best(i) = the cheapest way to arrive at position i.
// You can only arrive at i from i - 1 or from i - 2, so best(i) = the smaller of
// best(i - 1) + COST[i - 1] and best(i - 2) + COST[i - 2]. That rule is the recurrence; best(0) and
// best(1) are 0 (you may start there for free) and are the base cases; best(N) is the answer. Every DP
// in this folder follows these steps: say what one entry means, write how it is built from smaller
// entries, set the base cases, then fill in order. Like Fibonacci, only the last two values are needed.
// Fill them forward with a loop: with 100,000 steps, a recursive top-down version nests 100,000 calls
// deep and overflows the stack ("Maximum call stack size exceeded").
//
// example input: [10, 15, 20]
// example output: 15

const minCostStairs = (cost: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { minCostStairs };

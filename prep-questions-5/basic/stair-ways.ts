// Series 5 · 1.5 Ways up the stairs
// Difficulty: Easy · Suggested time: 30 minutes
// (New in series 5. Concept: Fibonacci numbers as a running DP, with modular arithmetic.)
//
// A staircase has N steps. You climb it from the bottom, taking either 1 or 2 steps at a time. Two
// climbs are different if the sequences of step sizes are different.
//
// For example, a staircase of 4 steps can be climbed in 5 ways:
//   1+1+1+1, 1+1+2, 1+2+1, 2+1+1 and 2+2.
//
// The number of ways grows very fast, so return it modulo 1,000,000,007.
//
// Write a function:
//
//   stairWays(N)
//
// that, given an integer N, returns the number of different ways to climb N steps, modulo 1,000,000,007.
//
// For example:
//   - given N = 4, the function should return 5, as explained above;
//   - given N = 10, the function should return 89;
//   - given N = 0, the function should return 1 (the empty climb).
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..1,000,000].
//
// Target: O(N) time, O(1) space. Trap: plain recursion is exponential, and the values pass
// Number.MAX_SAFE_INTEGER after about 78 steps, so take the modulo at every step.
//
// example input: 4
// example output: 5

const stairWays = (N: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { stairWays };

// Series 6 · dp 02 Fibonacci bottom-up
// Difficulty: Easy · Suggested time: 20 minutes
// Builds on: dp/01
//
// Given N, return F(N) mod 1,000,000,007, where F is the Fibonacci sequence (F(0) = 0, F(1) = 1,
// F(n) = F(n - 1) + F(n - 2)). Use a loop, not recursion.
//
// For example:
//   - given N = 10, the function should return 55;
//   - given N = 100, the function should return 687995182;
//   - given N = 0, the function should return 0.
//
// Assumptions:
//   - N is an integer within the range [0..1,000,000].
//
// Target: O(N) time, O(1) space.
//
// Concept: "bottom-up" dynamic programming (also called tabulation). Instead of starting at N and
// recursing down, start at the smallest answers, F(0) and F(1), and build upwards: F(2), then F(3),
// and so on, each from answers you already have. With N = 1,000,000 the top-down version from dp/01
// would nest a million calls deep and overflow the stack; a loop has no depth. And because F(i) only
// needs the two answers just before it, you don't even need a table: keep two variables and slide them
// forward. Take "mod 1,000,000,007" at each step so the numbers stay small and exact.
//
// example input: 10
// example output: 55

const fibMod = (n: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { fibMod };

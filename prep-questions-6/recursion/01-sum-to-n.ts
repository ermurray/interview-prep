// Series 6 · recursion 01 Sum to N
// Difficulty: Easy · Suggested time: 15 minutes
//
// Given a non-negative integer N, return 1 + 2 + ... + N, using recursion (no loops, and not the
// N * (N + 1) / 2 formula).
//
// For example:
//   - given N = 5, the function should return 15 (1 + 2 + 3 + 4 + 5);
//   - given N = 0, the function should return 0.
//
// Assumptions:
//   - N is an integer within the range [0..5,000].
//
// Target: O(N) time, O(N) space (the call stack).
//
// Concept: a recursive function solves a problem by solving a smaller copy of the same problem.
// Every recursive function needs two parts. The base case is the smallest input, answered directly
// without recursing (here: the sum up to 0). The recursive case shrinks the input and trusts the
// call to handle the smaller version: the sum up to N is N plus the sum up to N - 1. If the input
// does not shrink towards the base case on every call, the recursion never stops and you get
// "Maximum call stack size exceeded". Each call waits on the stack for the one below it, so the
// space used is the depth of the recursion.
//
// example input: 5
// example output: 15

const sumToN = (n: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { sumToN };

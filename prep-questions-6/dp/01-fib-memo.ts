// Series 6 · dp 01 Fibonacci with memoization
// Difficulty: Easy · Suggested time: 20 minutes
// Builds on: recursion/01
//
// The Fibonacci numbers are F(0) = 0, F(1) = 1, and F(n) = F(n - 1) + F(n - 2) after that:
// 0, 1, 1, 2, 3, 5, 8, 13, ... Given N, return F(N). Write it recursively, the way the definition
// reads, and make it fast by remembering answers.
//
// For example:
//   - given N = 10, the function should return 55;
//   - given N = 0, the function should return 0;
//   - given N = 78, the function should return 8944394323791464.
//
// Assumptions:
//   - N is an integer within the range [0..78] (F(78) is the largest that fits exactly in a number).
//
// Target: O(N) time.
//
// Concept: dynamic programming starts here. The plain recursive version is correct but calls
// F(n - 2) once from F(n) and again inside F(n - 1), and that repeats at every level, so the number of
// calls roughly doubles with each N: F(78) would take about 10^16 calls. The same small questions are
// being answered over and over ("overlapping subproblems"). Memoization fixes it: keep a Map from n to
// F(n); before computing, look in the Map; after computing, store the answer. Now each F(k) is worked
// out once, so it is O(N). This "top-down" style keeps the recursive shape and adds a cache.
//
// example input: 10
// example output: 55

const fib = (n: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { fib };

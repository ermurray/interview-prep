// Series 5 · 1.3 Count primes
// Difficulty: Easy · Suggested time: 30 minutes
// (New in series 5. Concept: the Sieve of Eratosthenes.)
//
// A prime is an integer greater than 1 whose only factors are 1 and itself. The first primes are
// 2, 3, 5, 7, 11, 13, ...
//
// Write a function:
//
//   countPrimes(N)
//
// that, given an integer N, returns how many primes are less than or equal to N.
//
// For example:
//   - given N = 10, the function should return 4 (2, 3, 5 and 7);
//   - given N = 2, the function should return 1;
//   - given N = 1, the function should return 0.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..5,000,000].
//
// Target: O(N log log N) time. Pattern: sieve: for each prime p, cross out p * p, p * p + p, ... up to N.
// Testing every number by trial division is about O(N√N), too slow for N = 5,000,000. A typed array
// (Uint8Array) keeps the sieve small and fast.
//
// example input: 10
// example output: 4

const countPrimes = (N: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { countPrimes };

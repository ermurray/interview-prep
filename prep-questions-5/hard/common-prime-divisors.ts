// Series 5 · 1.15 Common prime divisors
// Difficulty: Hard · Suggested time: 60 minutes
// (New in series 5. Concept: GCD to compare prime factors without factorising.)
//
// Two arrays A and B of Z positive integers are given. For each K, decide whether A[K] and B[K] have
// exactly the same set of prime divisors (how many times each prime appears does not matter).
//
// For example, for A = [12, 7, 30, 1] and B = [18, 49, 40, 1]:
//   - 12 = 2 * 2 * 3 and 18 = 2 * 3 * 3: both {2, 3}, same;
//   - 7 and 49 = 7 * 7: both {7}, same;
//   - 30 = 2 * 3 * 5 and 40 = 2 * 2 * 2 * 5: {2, 3, 5} and {2, 5}, different;
//   - 1 and 1: both have no prime divisors, same.
// The answer is 3.
//
// Write a function:
//
//   commonPrimeDivisors(A, B)
//
// that, given arrays A and B of Z positive integers, returns the number of positions K where A[K] and
// B[K] have the same set of prime divisors.
//
// For example:
//   - given A = [12, 7, 30, 1] and B = [18, 49, 40, 1], the function should return 3;
//   - given A = [1] and B = [2], the function should return 0.
//
// Write an efficient algorithm for the following assumptions:
//   - Z is an integer within the range [1..6,000];
//   - each element of arrays A and B is an integer within the range [1..2,147,483,647].
//
// Target: O(Z * log²(max)) time. Trap: factorising numbers up to 2^31 by trial division is far too slow.
// Pattern: let g = gcd(a, b). a has no prime outside g's primes exactly when repeatedly dividing a by
// gcd(a, g) reaches 1. Check a and b that way.
//
// example input: [12, 7, 30, 1], [18, 49, 40, 1]
// example output: 3

const commonPrimeDivisors = (A: number[], B: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { commonPrimeDivisors };

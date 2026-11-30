// Series 5 · 1.6 Semiprimes in ranges
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: a sieve that records the smallest prime factor, plus prefix sums.)
//
// A semiprime is a number that is the product of exactly two primes, which may be equal. The first
// semiprimes are 4, 6, 9, 10, 14, 15, 21, 22, 25, 26, ...
//
// An integer N and two non-empty arrays P and Q of M integers are given. Query K asks how many semiprimes
// lie in the range [P[K], Q[K]] (both ends included).
//
// For example, for N = 26, P = [1, 10, 16, 9] and Q = [26, 15, 20, 9]:
//   - [1, 26] contains 10 semiprimes: 4, 6, 9, 10, 14, 15, 21, 22, 25, 26;
//   - [10, 15] contains 3: 10, 14, 15;
//   - [16, 20] contains none;
//   - [9, 9] contains 1: 9.
//
// Write a function:
//
//   semiprimeRanges(N, P, Q)
//
// that, given an integer N and arrays P and Q of M integers, returns an array of M integers: the answer
// to each query.
//
// For example:
//   - given N = 26, P = [1, 10, 16, 9] and Q = [26, 15, 20, 9], the function should return [10, 3, 0, 1];
//   - given N = 1, P = [1] and Q = [1], the function should return [0].
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..50,000];
//   - M is an integer within the range [1..30,000];
//   - 1 <= P[K] <= Q[K] <= N for every K.
//
// Target: O(N log log N + M) time. Pattern: sieve to get each number's smallest prime factor f; k is a
// semiprime when k / f is prime. Then prefix-count semiprimes so each query is one subtraction.
//
// example input: 26, [1, 10, 16, 9], [26, 15, 20, 9]
// example output: [10, 3, 0, 1]

const semiprimeRanges = (N: number, P: number[], Q: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { semiprimeRanges };

// Series 5 · 1.1 Count factors
// Difficulty: Easy · Suggested time: 30 minutes
// (New in series 5. Concept: divisors come in pairs (i, N / i), so you only need to look up to √N.)
//
// A positive integer D is a factor of a positive integer N if there is an integer M such that N = D * M.
// For example, 6 is a factor of 24, because M = 4 satisfies 24 = 6 * 4.
//
// Write a function:
//
//   countFactors(N)
//
// that, given a positive integer N, returns the number of its factors.
//
// For example:
//   - given N = 24, the function should return 8, because 24 has 8 factors: 1, 2, 3, 4, 6, 8, 12 and 24;
//   - given N = 16, the function should return 5 (1, 2, 4, 8, 16: the factor 4 pairs with itself);
//   - given N = 1, the function should return 1.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..2,147,483,647].
//
// Target: O(√N) time. Trap: counting every i from 1 to N is about 2 billion steps for the largest N.
// Watch perfect squares: their square root must be counted once, not twice.
//
// example input: 24
// example output: 8

const countFactors = (N: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { countFactors };

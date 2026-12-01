// Series 6 · searching 06 Integer square root
// Difficulty: Medium · Suggested time: 25 minutes
// Builds on: searching/04
//
// Given a non-negative bigint N, return the largest bigint R with R × R <= N (the square root,
// rounded down).
//
// For example:
//   - given 8n, the function should return 2n;
//   - given 49n, the function should return 7n;
//   - given 10n ** 30n, the function should return 10n ** 15n.
//
// Assumptions:
//   - N is within the range [0..10^60].
//
// Target: O(log N) steps (about 200 for 10^60). Math.sqrt only works on numbers, and above 2^53 it
// rounds, so it can be off by one.
//
// Concept: binary search on the answer. There is no array here, but the question "is R × R <= N?" is
// true for every R up to the answer and false for every R after it. Any yes-then-no question like that
// can be binary searched: keep a range [lo, hi] that contains the answer (0 to N works), test the
// middle, and keep the half that still contains it. Because you are looking for the LAST R that passes,
// round the middle up ((lo + hi + 1) / 2) when the passing branch sets lo = mid; rounding down there
// can leave lo and hi stuck one apart forever. The same trick finds "the smallest speed that finishes in
// time" or "the largest capacity that fits".
//
// example input: 8n
// example output: 2n

const intSqrt = (n: bigint): bigint => {
  // your solution here
  throw new Error('Not implemented');
};

export { intSqrt };

// Series 6 · recursion 05 Fast power
// Difficulty: Medium · Suggested time: 30 minutes
//
// Given bigints BASE, EXP and MOD, return BASE^EXP mod MOD.
//
// For example:
//   - given BASE = 2n, EXP = 10n, MOD = 1000n, the function should return 24n (1024 mod 1000);
//   - given BASE = 7n, EXP = 0n, MOD = 13n, the function should return 1n;
//   - given BASE = 7n, EXP = 5n, MOD = 1n, the function should return 0n (everything mod 1 is 0).
//
// Assumptions:
//   - BASE is within the range [0..10^18], EXP within [0..10^18], MOD within [1..10^18].
//
// Target: O(log EXP) multiplications. Multiplying EXP times would take years for EXP = 10^15.
//
// Concept: divide and conquer. x^10 = (x^5)^2 and x^5 = x × (x^2)^2: an even exponent is the square of
// half the power, and an odd exponent is one extra x times that. Each call halves the exponent, so
// there are only about log2(EXP) calls (50 for 10^15). The base case is EXP = 0, where the answer is
// 1. To keep the numbers small, take "mod MOD" after every multiplication: (a × b) mod m equals
// ((a mod m) × (b mod m)) mod m. Compute the half power once and square it; calling it twice would
// undo the whole speed-up.
//
// example input: 2n, 10n, 1000n
// example output: 24n

const fastPower = (base: bigint, exp: bigint, mod: bigint): bigint => {
  // your solution here
  throw new Error('Not implemented');
};

export { fastPower };

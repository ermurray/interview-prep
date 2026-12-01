// Series 6 · recursion 02 Factorial
// Difficulty: Easy · Suggested time: 15 minutes
// Builds on: recursion/01
//
// Given a non-negative integer N, return N! = 1 × 2 × ... × N as a bigint, using recursion. By
// definition 0! = 1.
//
// For example:
//   - given N = 5, the function should return 120n;
//   - given N = 0, the function should return 1n;
//   - given N = 20, the function should return 2432902008176640000n.
//
// Assumptions:
//   - N is an integer within the range [0..1,000].
//
// Target: O(N) multiplications.
//
// Concept: the same shape as sum to N, with multiplication instead of addition: N! = N × (N - 1)!,
// and the base case is 0! = 1 (the empty product, just as the empty sum is 0). The values grow very
// fast: 18! already passes Number.MAX_SAFE_INTEGER (2^53 - 1), after which a plain number silently
// loses precision. A bigint (written 120n, or BigInt(n)) is an integer of any size. A bigint and a
// number cannot be mixed in one calculation, so convert with BigInt(n) first.
//
// example input: 5
// example output: 120n

const factorial = (n: number): bigint => {
  // your solution here
  throw new Error('Not implemented');
};

export { factorial };

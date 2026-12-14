// Series 6 · lodash 08 curry
// Difficulty: Hard · Suggested time: 35 minutes
// Builds on: lodash/07
//
// Write curry(FN): return a function that collects arguments across calls. Each call adds its
// arguments to the ones collected so far; once there are at least FN.length of them, call FN with all
// of them and return its result; until then, return a function that keeps collecting. A call with no
// arguments collects nothing. Partial results can be reused: calling the same partial function twice
// with different arguments must give two independent results. Arguments beyond FN.length are passed
// to FN as well.
//
// For example, with add3 = (a, b, c) => a + b + c and f = curry(add3):
//   - f(1)(2)(3), f(1, 2)(3), f(1)(2, 3) and f(1, 2, 3) should all return 6;
//   - const plus1 = f(1); plus1(2, 3) should return 6 and plus1(10, 20) should return 31;
//   - curry(() => 'done')() should return 'done'.
//
// Assumptions:
//   - FN.length is between 0 and 10 (FN.length counts parameters before the first default or rest one).
//
// Target: O(arguments) per call.
//
// Concept: closures that remember what they have collected. Write a helper that takes the arguments
// so far and returns a function; when that function is called, it builds a NEW array (so far + new),
// and either calls FN with it or returns the helper applied to the new array. Building a new array
// instead of pushing onto a shared one is what keeps reused partials independent: plus1(2) must not
// leave a 2 behind for plus1(10). FN.length is how a function says how many arguments it expects. Real
// curried types in TypeScript get complicated quickly, so this question uses a loose
// (...args: unknown[]) => unknown.
//
// example input: (a, b, c) => a + b + c, called as f(1)(2)(3)
// example output: 6

const curry = (fn: (...args: never[]) => unknown): ((...args: unknown[]) => unknown) => {
  // your solution here
  throw new Error('Not implemented');
};

export { curry };

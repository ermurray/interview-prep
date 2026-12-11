// Series 6 · lodash 07 memoize
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: dp/01
//
// Write memoize(FN, RESOLVER?): return a function that calls FN with the same arguments and returns
// its result, but remembers results so FN runs only once per key. The key is RESOLVER(...args) if a
// RESOLVER is given, otherwise just the first argument. Results that are falsy (0, undefined, ...) are
// remembered too. The returned function has a cache property: the Map from key to result, which
// callers can read or clear.
//
// For example:
//   - const square = memoize((n) => n * n); square(4) runs FN, square(4) again returns 16 from the
//     cache without running FN;
//   - const add = memoize((a, b) => a + b); add(1, 2) is 3, and add(1, 100) is also 3 (same key: 1);
//   - memoize((a, b) => a + b, (a, b) => `${a},${b}`) keys by both arguments.
//
// Assumptions:
//   - at most 1,000,000 distinct keys.
//
// Target: O(1) per cached call.
//
// Concept: a higher-order function (it takes a function and returns a new one) with a closure: the
// returned function keeps access to a Map created once inside memoize, and each memoized function gets
// its own. This is dp/01's memo, made reusable. Check cache.has(key), not cache.get(key), so that a
// stored undefined or 0 still counts as cached. The typing keeps FN's signature: A extends unknown[]
// captures the argument types and R the result, so the memoized function is (...args: A) => R plus a
// cache property. Functions are objects, so you can attach the property to the function you return;
// Object.assign does that and gives TypeScript exactly the combined type.
//
// example input: (n) => n * n, then calls 4, 4, 5
// example output: 16, 16, 25 (FN runs twice)

const memoize = <A extends unknown[], R>(
  fn: (...args: A) => R,
  resolver?: (...args: A) => unknown,
): ((...args: A) => R) & { cache: Map<unknown, R> } => {
  // your solution here
  throw new Error('Not implemented');
};

export { memoize };

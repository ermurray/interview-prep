// Series 6 · lodash 09 isEqual (deep)
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: recursion/07
//
// Write isEqual(A, B): return true if A and B have the same content, all the way down.
//   - primitives: equal if ===, except that NaN equals NaN (and 0 equals -0, as === already says);
//   - arrays: same length and equal elements in the same order;
//   - plain objects: the same own keys (in any order) with equal values; an array never equals an
//     object, even one with the same keys;
//   - Dates: the same time;
//   - Maps: the same keys (compared like Map keys) with equal values;
//   - Sets: the same members (compared like Set members; the tests only use primitives in Sets);
//   - anything compared with null, or with a value of a different kind, is not equal.
//
// For example:
//   - isEqual({ a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }) should return true;
//   - isEqual({ a: 1, b: 2 }, { b: 2, a: 1 }) should return true;
//   - isEqual([1, 2], [2, 1]) should return false;
//   - isEqual({ a: undefined }, { b: undefined }) should return false.
//
// Assumptions:
//   - values are at most 1,000 levels deep and contain no cycles.
//
// Target: O(size of the values) time.
//
// Concept: recursion with a type switch, and checks ordered from cheapest to most specific. Start
// with the shortcuts: A === B (also covers the same object twice), then the NaN case. Then, if either
// side is not an object, or is null, they differ. Next make sure both are the same KIND: comparing
// prototypes (Object.getPrototypeOf) separates arrays, plain objects, Dates, Maps and Sets in one
// test. Then handle each kind; plain objects and arrays can share one branch: compare the number of
// keys from Object.keys, then check every key of A is an own key of B with an equal value. Comparing
// key counts first is what catches extra keys on B; checking Object.hasOwn is what tells
// { a: undefined } apart from { b: undefined }.
//
// example input: { a: [1, { b: 2 }] }, { a: [1, { b: 2 }] }
// example output: true

const isEqual = (a: unknown, b: unknown): boolean => {
  // your solution here
  throw new Error('Not implemented');
};

export { isEqual };

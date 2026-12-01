// Series 6 · lodash 04 groupBy
// Difficulty: Medium · Suggested time: 20 minutes
//
// Write groupBy(ARR, KEY): return an object whose properties are the KEY results, each holding an
// array of the elements with that key, in their original order. Do not change ARR, and do not use
// Object.groupBy or Map.groupBy (the tests switch them off).
//
// For example:
//   - groupBy([6.1, 4.2, 6.3], Math.floor) should return { 4: [4.2], 6: [6.1, 6.3] };
//   - groupBy(['one', 'two', 'three'], (s) => s.length) should return { 3: ['one', 'two'], 5: ['three'] };
//   - groupBy([], (x) => x) should return {}.
//
// Assumptions:
//   - ARR has between 0 and 1,000,000 elements; KEY returns a string, number or symbol.
//
// Target: O(N) time.
//
// Concept: one pass, with a "create the bucket the first time" step: for each element, work out its
// key; if the result has no array for that key yet, create one; push the element. The trap is the
// plain {} object: it inherits properties such as 'constructor' and 'toString' from Object.prototype,
// so a check like if (!result[key]) sees a function there for those keys and never creates the array.
// Either check own properties (Object.hasOwn), or start from Object.create(null), an object with no
// prototype and so no inherited keys. The nullish assignment operator can create a missing bucket in
// one expression, but only on an object with no prototype: on a plain {} it falls into the same trap,
// because an inherited toString is not null or undefined. Record<K, T[]> is the TypeScript type for
// "an object from K to arrays of T".
//
// example input: [6.1, 4.2, 6.3], Math.floor
// example output: { 4: [4.2], 6: [6.1, 6.3] }

const groupBy = <T, K extends PropertyKey>(arr: T[], key: (item: T) => K): Record<K, T[]> => {
  // your solution here
  throw new Error('Not implemented');
};

export { groupBy };

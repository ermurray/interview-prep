// Series 6 · lodash 10 cloneDeep
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: lodash/09
//
// Write cloneDeep(VALUE): return a deep copy. Primitives come back as they are. Arrays, plain
// objects, Dates, Maps and Sets are copied, and so is everything inside them, so changing the copy
// never changes the original. Circular references must work: if the original refers to itself, the
// copy refers to the copy. An object that appears twice in the original is copied once, and both places
// in the copy point to that one copy. Do not use structuredClone (the tests switch it off), and do not
// change VALUE.
//
// For example:
//   - for O = { a: [1, { b: 2 }] }, cloneDeep(O) equals O, but cloneDeep(O).a !== O.a;
//   - for O with O.self = O, the copy C has C.self === C;
//   - cloneDeep(new Map([['k', { v: 1 }]])) is a new Map whose value is a new { v: 1 }.
//
// Assumptions:
//   - values are at most 1,000 levels deep and have at most 100,000 objects.
//
// Target: O(size of the value) time.
//
// Concept: recursion plus a "visited" map, the same idea that stops a graph search from looping
// forever. Keep a Map from each original object to its copy. Before copying an object, check the map:
// if it is there, return the copy you already made. When you create a copy, put it in the map BEFORE
// copying what is inside; that order is what makes a cycle work, because the object's own children
// can then find the copy. Use a Map, not a plain object, because Map keys can be objects. Then switch
// on the kind, as in isEqual: new Date(time) for Dates, new Map / new Set filled with copied entries,
// and [] or {} filled key by key for arrays and objects.
//
// example input: { a: [1, { b: 2 }] }
// example output: { a: [1, { b: 2 }] } (a new object, sharing nothing with the input)

const cloneDeep = <T>(value: T): T => {
  // your solution here
  throw new Error('Not implemented');
};

export { cloneDeep };

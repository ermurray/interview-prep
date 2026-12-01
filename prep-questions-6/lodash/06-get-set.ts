// Series 6 · lodash 06 get / set by path
// Difficulty: Medium · Suggested time: 40 minutes
//
// A PATH names a nested property. It is either a string like 'a[0].b.c' (dots between keys, an
// array index in brackets or after a dot: 'a.0.b.c' means the same) or an array of keys like
// ['a', 0, 'b', 'c']. Write two functions:
//   - get(OBJ, PATH, DEFAULT?): the value at PATH, or DEFAULT if any step along the way is missing,
//     null or undefined. Never throw. Falsy values such as 0, '' and null at the END are returned, not
//     replaced; only an undefined result becomes DEFAULT. An empty path returns OBJ itself.
//   - set(OBJ, PATH, VALUE): put VALUE at PATH, creating whatever is missing on the way: an array when
//     the NEXT key is a whole number, otherwise an object. A primitive in the way is replaced. Existing
//     values elsewhere are kept. set changes OBJ and returns it.
//
// For example, for OBJ = { a: [{ b: { c: 3 } }] }:
//   - get(OBJ, 'a[0].b.c') should return 3;
//   - get(OBJ, 'a.b.c', 'default') should return 'default';
//   - set({}, 'a[0].b.c', 4) should return { a: [{ b: { c: 4 } }] }.
//
// Assumptions:
//   - keys in string paths are made of letters, digits and _; paths are at most 100 keys long.
//
// Target: O(path length) time.
//
// Concept: turn the path into a list of keys first, and the rest is a loop. One way: replace each
// '[0]' with '.0', split on '.', and drop empty pieces; an array path is already a list. get walks the
// keys, stepping into the current value, and stops early with DEFAULT when the current value is null
// or undefined (both would throw on a property read; ?. also helps). set walks to the second-to-last
// key, creating containers as needed, then assigns the last key. To pick array or object, look one key
// ahead: the container at step i is indexed by key i + 1. Because the result is any shape, the types
// are unknown and Record<string | number, unknown>, narrowed where you need them.
//
// example input: { a: [{ b: { c: 3 } }] }, 'a[0].b.c'
// example output: 3

const get = (obj: unknown, path: string | (string | number)[], defaultValue?: unknown): unknown => {
  // your solution here
  throw new Error('Not implemented');
};

const set = <T extends object>(obj: T, path: string | (string | number)[], value: unknown): T => {
  // your solution here
  throw new Error('Not implemented');
};

export { get, set };

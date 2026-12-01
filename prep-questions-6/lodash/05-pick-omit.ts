// Series 6 · lodash 05 pick / omit
// Difficulty: Medium · Suggested time: 20 minutes
//
// Write two functions. Both return a new object and leave the input unchanged; the values are copied
// as they are (a nested array in the result is the same array as in the input).
//   - pick(OBJ, KEYS): an object with only the listed keys. A key OBJ does not actually have is left
//     out (not set to undefined); a key that is there with the value undefined is kept.
//   - omit(OBJ, KEYS): an object with every own key except the listed ones.
//
// For example, for USER = { id: 1, name: 'Ann', email: 'ann@example.com', admin: false }:
//   - pick(USER, ['id', 'name']) should return { id: 1, name: 'Ann' };
//   - omit(USER, ['email', 'admin']) should return { id: 1, name: 'Ann' };
//   - pick(USER, ['admin']) should return { admin: false }.
//
// Assumptions:
//   - OBJ is a plain object with at most 1,000 keys.
//
// Target: O(keys) time.
//
// Concept: the logic is short; this question is about the types. K extends keyof T means KEYS can
// only list keys OBJ really has, so pick(user, ['nmae']) is a compile error. Pick<T, K> and Omit<T, K>
// are built-in TypeScript utility types for exactly these results, so the caller gets precise types
// back. For pick, Object.hasOwn(obj, key) tells "missing" apart from "there, but undefined" (the in
// operator would also find inherited keys). For omit, make a shallow copy first and then delete the
// listed keys from the copy, never from the input.
//
// example input: { id: 1, name: 'Ann', email: 'ann@example.com', admin: false }, ['id', 'name']
// example output: { id: 1, name: 'Ann' }

const pick = <T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K> => {
  // your solution here
  throw new Error('Not implemented');
};

const omit = <T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K> => {
  // your solution here
  throw new Error('Not implemented');
};

export { pick, omit };

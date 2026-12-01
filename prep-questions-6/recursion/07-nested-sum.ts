// Series 6 · recursion 07 Nested sum
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: recursion/06
//
// A JSON-like value is a number, string, boolean, null, an array of values or an object whose
// properties are values, nested to any depth. Given one, return the sum of every number in it, at any
// depth. Strings (even '5'), booleans and null add nothing. Do not change the input.
//
// For example:
//   - given { a: 1, b: { c: 2, d: [3, 4] } }, the function should return 10;
//   - given 5, the function should return 5;
//   - given { a: '5', b: true, c: null }, the function should return 0.
//
// Assumptions:
//   - the value has at most 100,000 numbers and is at most 1,000 levels deep.
//
// Target: O(size of the value) time.
//
// Concept: recursion with several kinds of input. Decide what each kind contributes: a number is
// its own sum (a base case), a string, boolean or null is 0 (another base case), and an array or
// object is the sum of the sums of its values (the recursive case). Object.values gives the values of
// both an object and an array, so one recursive branch can handle both. Check null before typeof
// 'object', because typeof null is 'object' in JavaScript.
//
// example input: { a: 1, b: { c: 2, d: [3, 4] } }
// example output: 10

type Nested = number | string | boolean | null | Nested[] | { [key: string]: Nested };

const nestedSum = (value: Nested): number => {
  // your solution here
  throw new Error('Not implemented');
};

export type { Nested };
export { nestedSum };

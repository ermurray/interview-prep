// Series 4 · 2.9 pipeAsync(...fns) and ary(fn, n)
// (Series 1-3: 2.9 curry / compose + pipe / partial + once. Concept: higher-order functions.)
//
//   - pipeAsync(f, g, h) returns an async function: it calls f with all its arguments, then passes each
//     result to the next function. Any function may return a plain value or a promise. If one throws or
//     rejects, the returned promise rejects. pipeAsync() with no functions resolves with its first
//     argument.
//   - ary(fn, n) returns a function that calls fn with only its first n arguments, ignoring the rest.
//     This fixes the classic trap ['1', '2', '3'].map(parseInt) -> [1, NaN, NaN], because map passes
//     (value, index, array) and parseInt reads the index as a radix.
//
// example input:  ['1', '2', '3'].map(ary(parseInt, 1))
// example output: [1, 2, 3]
// example input:  await pipeAsync(fetchUser, (u) => u.name, (n) => n.toUpperCase())(1)
// example output: 'ADA'

// Each step takes the previous step's result, which a plain array type can't express, so steps are
// typed loosely.
type Step = (...args: any[]) => unknown;

const pipeAsync = (...fns: Step[]): ((...args: unknown[]) => Promise<unknown>) => {
  // your solution here
  throw new Error('Not implemented');
};

const ary = <T, R>(
  fn: (this: T, ...args: never[]) => R,
  n: number,
): ((this: T, ...args: unknown[]) => R) => {
  // your solution here
  throw new Error('Not implemented');
};

export { pipeAsync, ary };

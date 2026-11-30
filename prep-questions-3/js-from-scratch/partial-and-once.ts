// Series 3 · 2.9 partial(fn, ...args) with placeholders, and once(fn)
// (Series 1: 2.9 curry · Series 2: 2.9 compose / pipe. Concept: higher-order functions.)
//
//   - partial(fn, ...preset) returns a function that calls fn with the preset arguments first. A preset
//     argument can be the exported placeholder `_`: call-time arguments fill the placeholders from left to
//     right, and any left over are added at the end. Preserve `this`.
//       partial(f, _, 2)(1)        -> f(1, 2)
//       partial(f, 1, _, 3)(2, 4)  -> f(1, 2, 3, 4)
//   - once(fn) returns a function that calls fn the first time only, and afterwards returns the first
//     result without calling fn again. Preserve `this` and the arguments for that first call.
//
// example input:  const greet = (greeting, name) => greeting + ' ' + name; partial(greet, _, 'ada')('hi')
// example output: 'hi ada'

// eslint-disable-next-line @typescript-eslint/naming-convention -- placeholder named like lodash's _
const _: unique symbol = Symbol('placeholder'); // provided: use this as the placeholder, don't change it

type Placeholder = typeof _;

const partial = <T, R>(
  fn: (this: T, ...args: never[]) => R,
  ...preset: (Placeholder | unknown)[]
): ((this: T, ...args: unknown[]) => R) => {
  // your solution here
  throw new Error('Not implemented');
};

const once = <T, A extends unknown[], R>(
  fn: (this: T, ...args: A) => R,
): ((this: T, ...args: A) => R) => {
  // your solution here
  throw new Error('Not implemented');
};

export { _, partial, once };

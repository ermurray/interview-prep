// 2.9 curry(fn). curry(sum3)(1)(2)(3), curry(sum3)(1, 2)(3) and curry(sum3)(1)(2, 3) all return the same result.
// example input:  const sum3 = (a, b, c) => a + b + c; curry(sum3)(1)(2, 3)
// example output: 6

// Each call returns either another curried function or fn's result, so the result is typed loosely.
type Curried = (this: unknown, ...args: unknown[]) => any;

const curry = (fn: (this: never, ...args: never[]) => unknown): Curried => {
  // your solution here
  throw new Error('Not implemented');
};

export { curry };

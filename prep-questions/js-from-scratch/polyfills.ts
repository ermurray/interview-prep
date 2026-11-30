// 2.12 Polyfills. Function.prototype.bind, Array.prototype.reduce, and a minimal Promise with then chaining.
//  - myBind is written as if installed on Function.prototype (`this` is the function):
//      Function.prototype.myBind = myBind
//  - myReduce is written as if installed on Array.prototype (`this` is the array). Match the native behaviour:
//    no initial value uses the first element; empty array without an initial value throws a TypeError.
//  - MyPromise: new MyPromise((resolve, reject) => ...), .then(onFulfilled, onRejected) returns a new
//    MyPromise, .catch(onRejected). Handlers run asynchronously; returning a promise/thenable from a
//    handler adopts its state; a thrown error rejects the next promise.
// example input:  function greet(g) { return g + ' ' + this.name; } myBind.call(greet, { name: 'ada' }, 'hi')()
// example output: 'hi ada'
// example input:  myReduce.call([1, 2, 3], (acc, x) => acc + x, 0)
// example output: 6
// example input:  new MyPromise(r => r(1)).then(x => x + 1).then(x => console.log(x))
// example output: logs 2

function myBind<R>(
  this: (this: never, ...args: never[]) => R,
  thisArg: unknown,
  ...boundArgs: unknown[]
): (...args: unknown[]) => R {
  // your solution here
  throw new Error('Not implemented');
}

function myReduce<T, U>(
  this: T[],
  callback: (accumulator: U, value: T, index: number, array: T[]) => U,
  initialValue?: U,
): U {
  // your solution here
  throw new Error('Not implemented');
}

type Executor<T> = (
  resolve: (value: T | PromiseLike<T>) => void,
  reject: (reason?: unknown) => void,
) => void;

class MyPromise<T> {
  constructor(executor: Executor<T>) {
    // your solution here
  }

  then<R1 = T, R2 = never>(
    onFulfilled?: ((value: T) => R1 | PromiseLike<R1>) | null,
    onRejected?: ((reason: unknown) => R2 | PromiseLike<R2>) | null,
  ): MyPromise<R1 | R2> {
    // your solution here
    throw new Error('Not implemented');
  }

  catch<R = never>(
    onRejected?: ((reason: unknown) => R | PromiseLike<R>) | null,
  ): MyPromise<T | R> {
    // your solution here
    throw new Error('Not implemented');
  }
}

export { myBind, myReduce, MyPromise };

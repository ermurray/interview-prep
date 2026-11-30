import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const {
  myBind,
  myReduce: myReduceGeneric,
  MyPromise,
} = await load<typeof import('../../prep-questions/js-from-scratch/polyfills.ts')>(
  'js-from-scratch',
  'polyfills',
);

// .call() can't infer myReduce's type parameters, so the tests use a loosely typed view of it.
type Reducer = (acc: any, value: any, index: number, array: unknown[]) => unknown;
const myReduce = myReduceGeneric as (
  this: unknown[],
  callback: Reducer,
  initialValue?: unknown,
) => unknown;

// The bind test installs myBind on Function.prototype.
declare global {
  interface Function {
    myBind?: typeof myBind;
  }
}

// Fail fast (instead of hanging) if a then/catch handler is never called.
const withTimeout = (promise: PromiseLike<unknown>, ms = 1000) => {
  let timer: NodeJS.Timeout | undefined;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`no result after ${ms}ms: handler never called`)),
      ms,
    );
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
};
const settle = (
  body: (done: (value?: unknown) => void, fail: (reason?: unknown) => void) => void,
) => withTimeout(new Promise(body));

// ---- bind ----
test('bind: binds this', () => {
  function getName(this: { name: string }) {
    return this.name;
  }
  assert.equal(myBind.call(getName, { name: 'ada' })(), 'ada');
});
test('bind: partial arguments', () => {
  function greet(this: { name: string }, greeting: string, punct: string) {
    return `${greeting} ${this.name}${punct}`;
  }
  assert.equal(myBind.call(greet, { name: 'ada' }, 'hi')('!'), 'hi ada!');
});
test('bind: works when installed on Function.prototype', () => {
  function add(this: { base: number }, a: number, b: number) {
    return this.base + a + b;
  }
  Function.prototype.myBind = myBind;
  try {
    assert.equal(add.myBind!({ base: 1 }, 2)(3), 6);
  } finally {
    delete Function.prototype.myBind;
  }
});

// ---- reduce ----
test('reduce: with an initial value', () =>
  assert.equal(
    myReduce.call([1, 2, 3], (acc, x) => acc + x, 0),
    6,
  ));
test('reduce: without an initial value uses the first element', () =>
  assert.equal(
    myReduce.call([1, 2, 3], (acc, x) => acc * x),
    6,
  ));
test('reduce: passes index and array', () => {
  const arr = ['a', 'b'];
  const seen: unknown[] = [];
  myReduce.call(
    arr,
    (acc, x, i, a) => {
      seen.push([x, i, a === arr]);
      return acc;
    },
    null,
  );
  assert.deepEqual(seen, [
    ['a', 0, true],
    ['b', 1, true],
  ]);
});
test('reduce: empty array with no initial value throws TypeError', () =>
  assert.throws(() => myReduce.call([], (a, b) => a + b), TypeError));
test('reduce: empty array with an initial value returns it', () =>
  assert.equal(
    myReduce.call([], (a, b) => a + b, 42),
    42,
  ));

// ---- Promise ----
test('MyPromise: resolves and chains then', async () => {
  const value = await settle((done) => {
    new MyPromise<number>((r) => r(1)).then((x) => x + 1).then((x) => done(x));
  });
  assert.equal(value, 2);
});
test('MyPromise: handlers run asynchronously', () => {
  const order: string[] = [];
  new MyPromise<void>((r) => r()).then(() => order.push('then'));
  order.push('sync');
  assert.deepEqual(order, ['sync']);
});
test('MyPromise: async resolve', async () => {
  const value = await settle((done) => {
    new MyPromise((r) => setTimeout(() => r('later'), 5)).then(done);
  });
  assert.equal(value, 'later');
});
test('MyPromise: rejection skips then and reaches catch', async () => {
  const value = await settle((done) => {
    new MyPromise((_, rej) => rej(new Error('boom')))
      .then(() => 'nope')
      .catch((e) => done((e as Error).message));
  });
  assert.equal(value, 'boom');
});
test('MyPromise: throwing in a handler rejects the next promise', async () => {
  const value = await settle((done) => {
    new MyPromise((r) => r(1))
      .then(() => {
        throw new Error('thrown');
      })
      .then(null, (e) => done((e as Error).message));
  });
  assert.equal(value, 'thrown');
});
test('MyPromise: returning a promise from then adopts its value', async () => {
  const value = await settle((done) => {
    new MyPromise<number>((r) => r(1))
      .then((x) => new MyPromise<number>((r) => setTimeout(() => r(x + 10), 5)))
      .then(done);
  });
  assert.equal(value, 11);
});
test('MyPromise: an executor that throws rejects', async () => {
  const value = await settle((done) => {
    new MyPromise(() => {
      throw new Error('exec');
    }).catch((e) => done((e as Error).message));
  });
  assert.equal(value, 'exec');
});
test('MyPromise: resolves only once', async () => {
  const seen: unknown[] = [];
  await settle((done) => {
    new MyPromise<number>((r, rej) => {
      r(1);
      r(2);
      rej(3);
    }).then(
      (x) => {
        seen.push(x);
        done();
      },
      (e) => {
        seen.push(e);
        done();
      },
    );
  });
  assert.deepEqual(seen, [1]);
});
test('MyPromise: works with await (thenable)', async () => {
  assert.equal(
    // eslint-disable-next-line @typescript-eslint/return-await -- awaiting the thenable is what the test checks
    await withTimeout((async () => await new MyPromise((r) => r('awaited')))()),
    'awaited',
  );
});

// ---- more edge cases ----
test('bind: bound arguments come before call-time arguments', () => {
  function list(...args: unknown[]) {
    return args;
  }
  assert.deepEqual(myBind.call(list, null, 1, 2)(3, 4), [1, 2, 3, 4]);
});
test('reduce: an explicit undefined initial value is used', () =>
  assert.deepEqual(
    myReduce.call([1], (acc, x) => [acc, x], undefined),
    [undefined, 1],
  ));
test('reduce: one element and no initial value returns it without calling back', () => {
  let calls = 0;
  assert.equal(
    myReduce.call([7], () => {
      calls++;
    }),
    7,
  );
  assert.equal(calls, 0);
});
test('reduce: builds an object', () =>
  assert.deepEqual(
    myReduce.call(['a', 'b'], (acc, k, i) => ({ ...acc, [k]: i }), {}),
    { a: 0, b: 1 },
  ));
test('MyPromise: then without handlers passes the value through', async () => {
  const value = await settle((done) => {
    new MyPromise((r) => r(5)).then(null).then(undefined).then(done);
  });
  assert.equal(value, 5);
});
test('MyPromise: rejection passes through then() without an error handler', async () => {
  const value = await settle((done) => {
    new MyPromise((_, rej) => rej('why')).then((x) => x).then(null, done);
  });
  assert.equal(value, 'why');
});
test('MyPromise: several then() calls on one promise all run, in order', async () => {
  const seen: string[] = [];
  await settle((done) => {
    const p = new MyPromise((r) => setTimeout(() => r('v'), 5));
    p.then((v) => seen.push(`a:${v}`));
    p.then((v) => {
      seen.push(`b:${v}`);
      done();
    });
  });
  assert.deepEqual(seen, ['a:v', 'b:v']);
});
test('MyPromise: catch() returns a value that continues the chain', async () => {
  const value = await settle((done) => {
    new MyPromise((_, rej) => rej(new Error('x'))).catch(() => 'recovered').then(done);
  });
  assert.equal(value, 'recovered');
});
test('MyPromise: then() on an already-settled promise still runs asynchronously', async () => {
  const order: string[] = [];
  const p = new MyPromise<void>((r) => r());
  await settle((done) => {
    p.then(() => {
      order.push('then');
      done();
    });
    order.push('sync');
  });
  assert.deepEqual(order, ['sync', 'then']);
});

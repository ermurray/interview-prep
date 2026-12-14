import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { memoize } = await load<typeof import('../../prep-questions-6/lodash/07-memoize.ts')>(
  'lodash',
  '07-memoize',
);

test('example: the function runs once per argument', () => {
  let calls = 0;
  const square = memoize((n: number) => {
    calls += 1;
    return n * n;
  });
  assert.equal(square(4), 16);
  assert.equal(square(4), 16);
  assert.equal(square(5), 25);
  assert.equal(calls, 2);
});
test('cached falsy results are not recomputed', () => {
  let calls = 0;
  const f = memoize((n: number) => {
    calls += 1;
    return n === 0 ? undefined : 0;
  });
  f(0);
  f(0);
  f(1);
  f(1);
  assert.equal(calls, 2);
});
test('by default only the first argument is the key', () => {
  const add = memoize((a: number, b: number) => a + b);
  assert.equal(add(1, 2), 3);
  assert.equal(add(1, 100), 3);
});
test('a resolver builds the key from all the arguments', () => {
  const add = memoize(
    (a: number, b: number) => a + b,
    (a, b) => `${a},${b}`,
  );
  assert.equal(add(1, 2), 3);
  assert.equal(add(1, 100), 101);
});
test('objects are keyed by reference', () => {
  let calls = 0;
  const size = memoize((o: object) => {
    calls += 1;
    return Object.keys(o).length;
  });
  const o = { a: 1 };
  size(o);
  size(o);
  size({ a: 1 });
  assert.equal(calls, 2);
});
test('the cache is a Map you can read and clear', () => {
  let calls = 0;
  const f = memoize((n: number) => {
    calls += 1;
    return n + 1;
  });
  f(1);
  assert.ok(f.cache instanceof Map);
  assert.equal(f.cache.get(1), 2);
  f.cache.clear();
  f(1);
  assert.equal(calls, 2);
});
test('each memoized function has its own cache', () => {
  const f = memoize((n: number) => n + 1);
  const g = memoize((n: number) => n + 2);
  assert.equal(f(1), 2);
  assert.equal(g(1), 3);
});
test('works for recursion: memoized fibonacci(78) is fast', () => {
  const fibo: (n: number) => number = memoize((n: number): number =>
    n < 2 ? n : fibo(n - 1) + fibo(n - 2),
  );
  assert.equal(fibo(78), 8944394323791464);
});

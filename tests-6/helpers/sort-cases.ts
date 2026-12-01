// Shared test cases for the series 6 sorting questions. The built-in sorts are switched off while
// the solution runs, so calling them fails. Each test file registers the cases itself (the reporter
// groups results by the file that calls test()):
//   for (const c of sortCases(mergeSort, {...})) test(c.name, c.run);
import assert from 'node:assert/strict';
import { withForbidden } from './forbid.ts';

type SortFn = (arr: number[]) => number[];

// Small deterministic random numbers, so every run uses the same inputs.
const randomInts = (n: number, lo: number, hi: number, seed = 1): number[] => {
  let s = seed;
  return Array.from({ length: n }, () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return lo + (s % (hi - lo + 1));
  });
};

const expected = (a: number[]): number[] => [...a].sort((x, y) => x - y);

const run = (fn: SortFn, a: number[]): number[] =>
  withForbidden(
    ['Array.prototype.sort', 'Array.prototype.toSorted', 'TypedArray.prototype.sort'],
    () => fn(a),
  );

const timedSort = (fn: SortFn, a: number[], limit: number, hint: string): void => {
  const want = expected(a);
  const start = Date.now();
  const got = run(fn, a);
  const ms = Date.now() - start;
  assert.deepEqual(got, want);
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

interface Options {
  integersOnly?: boolean; // counting sort: no decimals
  sizes: { name: string; input: () => number[]; limit: number; hint: string }[];
}

interface Case {
  name: string;
  run: () => void;
}

const sortCases = (fn: SortFn, { integersOnly = false, sizes }: Options): Case[] => {
  const cases: Case[] = [];
  const test = (name: string, body: () => void): void => {
    cases.push({ name, run: body });
  };
  test('example: [5, 2, 4, 6, 1, 3] -> [1, 2, 3, 4, 5, 6]', () =>
    assert.deepEqual(run(fn, [5, 2, 4, 6, 1, 3]), [1, 2, 3, 4, 5, 6]));
  test('[] -> []', () => assert.deepEqual(run(fn, []), []));
  test('one element', () => assert.deepEqual(run(fn, [7]), [7]));
  test('two elements, reversed', () => assert.deepEqual(run(fn, [2, 1]), [1, 2]));
  test('duplicates', () => assert.deepEqual(run(fn, [3, 1, 3, 2, 1, 3]), [1, 1, 2, 3, 3, 3]));
  test('negatives and zero', () => assert.deepEqual(run(fn, [0, -5, 3, -1, 0]), [-5, -1, 0, 0, 3]));
  test('numbers, not text order: [10, 9, 100, 1] -> [1, 9, 10, 100]', () =>
    assert.deepEqual(run(fn, [10, 9, 100, 1]), [1, 9, 10, 100]));
  if (!integersOnly) {
    test('decimals', () => assert.deepEqual(run(fn, [1.5, -0.5, 1.25]), [-0.5, 1.25, 1.5]));
  }
  test('already sorted', () => assert.deepEqual(run(fn, [1, 2, 3, 4, 5]), [1, 2, 3, 4, 5]));
  test('reverse sorted', () => assert.deepEqual(run(fn, [5, 4, 3, 2, 1]), [1, 2, 3, 4, 5]));
  test('random 500', () => {
    const a = randomInts(500, -1000, 1000, 7);
    assert.deepEqual(run(fn, a), expected(a));
  });
  test('returns a new array and does not change the input', () => {
    const a = [3, 1, 2];
    const r = run(fn, a);
    assert.deepEqual(a, [3, 1, 2]);
    assert.notEqual(r, a);
  });
  test('does not call the built-in sort', () => {
    // run() switches the built-ins off; this checks the solution still works without them.
    assert.deepEqual(run(fn, [2, 3, 1]), [1, 2, 3]);
  });
  for (const s of sizes) {
    test(s.name, () => timedSort(fn, s.input(), s.limit, s.hint));
  }
  return cases;
};

export type { Case };
export { randomInts, sortCases };

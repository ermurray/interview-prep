import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import load from '../helpers/load.ts';

const { binarySearch } = await load<
  typeof import('../../prep-questions-6/searching/02-binary-search.ts')
>('searching', '02-binary-search');

const builtins = [
  'Array.prototype.indexOf',
  'Array.prototype.lastIndexOf',
  'Array.prototype.includes',
  'Array.prototype.findIndex',
] as const;

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

const find = (a: number[], t: number): number =>
  withForbidden([...builtins], () => binarySearch(a, t));

test('example: [1, 3, 5, 7, 9, 11], 7 -> 3', () => assert.equal(find([1, 3, 5, 7, 9, 11], 7), 3));
test('missing -> -1', () => assert.equal(find([1, 3, 5, 7], 4), -1));
test('[] -> -1', () => assert.equal(find([], 1), -1));
test('one element, found', () => assert.equal(find([5], 5), 0));
test('one element, missing', () => assert.equal(find([5], 6), -1));
test('first and last', () => {
  assert.equal(find([1, 2, 3, 4], 1), 0);
  assert.equal(find([1, 2, 3, 4], 4), 3);
});
test('smaller and bigger than everything -> -1', () => {
  assert.equal(find([10, 20], 5), -1);
  assert.equal(find([10, 20], 25), -1);
});
test('negatives', () => assert.equal(find([-9, -4, 0, 3], -4), 1));
test('duplicates: any matching index', () => {
  const a = [1, 2, 2, 2, 3];
  assert.equal(a[find(a, 2)], 2);
});
test('every element of a 1,000-element array is found', () => {
  const a = Array.from({ length: 1000 }, (_, i) => i * 2);
  for (let i = 0; i < 1000; i++) assert.equal(find(a, i * 2), i);
  assert.equal(find(a, 7), -1);
});
test('100,000 lookups in an array of 1,000,000 in O(log N) each', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => i * 3);
  const targets = Array.from({ length: 100000 }, (_, i) => (i * 7919) % 3000000);
  const results: number[] = [];
  // One guard around the whole loop, so the timing measures the solution, not the guard.
  timed(500, 'halve the range on every step instead of scanning', () =>
    withForbidden([...builtins], () => {
      for (const t of targets) results.push(binarySearch(a, t));
    }),
  );
  targets.forEach((t, i) => assert.equal(results[i], t % 3 === 0 ? t / 3 : -1));
});

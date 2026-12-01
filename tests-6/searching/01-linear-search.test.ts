import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import load from '../helpers/load.ts';

const { linearSearch } = await load<
  typeof import('../../prep-questions-6/searching/01-linear-search.ts')
>('searching', '01-linear-search');

const builtins = [
  'Array.prototype.indexOf',
  'Array.prototype.lastIndexOf',
  'Array.prototype.includes',
  'Array.prototype.findIndex',
] as const;

const find = (a: number[], t: number): number =>
  withForbidden([...builtins], () => linearSearch(a, t));

test('example: [4, 2, 7, 1], 7 -> 2', () => assert.equal(find([4, 2, 7, 1], 7), 2));
test('missing -> -1', () => assert.equal(find([4, 2, 7, 1], 5), -1));
test('[] -> -1', () => assert.equal(find([], 1), -1));
test('first match wins: [3, 1, 3], 3 -> 0', () => assert.equal(find([3, 1, 3], 3), 0));
test('last element', () => assert.equal(find([1, 2, 3], 3), 2));
test('0 and -0 are equal', () => assert.equal(find([5, -0], 0), 1));
test('NaN is never found', () => assert.equal(find([Number.NaN], Number.NaN), -1));
test('does not use indexOf / includes / findIndex', () => assert.equal(find([9, 8], 8), 1));

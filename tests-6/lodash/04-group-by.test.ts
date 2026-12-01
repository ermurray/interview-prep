import test from 'node:test';
import assert from 'node:assert/strict';
import { withForbidden } from '../helpers/forbid.ts';
import load from '../helpers/load.ts';

const { groupBy } = await load<typeof import('../../prep-questions-6/lodash/04-group-by.ts')>(
  'lodash',
  '04-group-by',
);

const timed = (limit: number, hint: string, fn: () => void): void => {
  const start = Date.now();
  fn();
  const ms = Date.now() - start;
  assert.ok(ms < limit, `took ${ms}ms; ${hint}`);
};

const run = <R>(fn: () => R): R => withForbidden(['Object.groupBy', 'Map.groupBy'], fn);
// Compare as a plain object, so an Object.create(null) result is fine too.
const plain = (o: object): object => ({ ...o });

test('example: groupBy([6.1, 4.2, 6.3], Math.floor) -> { 4: [4.2], 6: [6.1, 6.3] }', () =>
  assert.deepEqual(plain(run(() => groupBy([6.1, 4.2, 6.3], Math.floor))), {
    4: [4.2],
    6: [6.1, 6.3],
  }));
test('group by string length', () =>
  assert.deepEqual(plain(run(() => groupBy(['one', 'two', 'three'], (s) => s.length))), {
    3: ['one', 'two'],
    5: ['three'],
  }));
test('[] -> {}', () => assert.deepEqual(plain(run(() => groupBy([], (x) => x))), {}));
test('keeps the original order inside each group', () =>
  assert.deepEqual(
    plain(run(() => groupBy([3, 1, 4, 1, 5, 9, 2, 6], (x) => (x % 2 ? 'odd' : 'even')))),
    {
      odd: [3, 1, 1, 5, 9],
      even: [4, 2, 6],
    },
  ));
test('group by a property', () => {
  const people = [
    { name: 'Ann', team: 'red' },
    { name: 'Bo', team: 'blue' },
    { name: 'Cy', team: 'red' },
  ];
  assert.deepEqual(plain(run(() => groupBy(people, (p) => p.team))), {
    red: [people[0], people[2]],
    blue: [people[1]],
  });
});
test("keys like 'constructor' and 'toString' work", () =>
  assert.deepEqual(
    plain(run(() => groupBy(['a', 'b', 'c'], (x) => (x === 'b' ? 'toString' : 'constructor')))),
    {
      constructor: ['a', 'c'],
      toString: ['b'],
    },
  ));
test('the input is not changed', () => {
  const a = [1, 2, 3];
  run(() => groupBy(a, (x) => x % 2));
  assert.deepEqual(a, [1, 2, 3]);
});
test('1,000,000 elements in O(N)', () => {
  const a = Array.from({ length: 1000000 }, (_, i) => i);
  timed(1000, 'one pass, pushing onto each group', () => {
    const r = run(() => groupBy(a, (x) => x % 10));
    assert.equal(r[3].length, 100000);
  });
});

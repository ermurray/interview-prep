import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { quickSort } = await load<typeof import('../../prep-questions-6/sorting/05-quick-sort.ts')>(
  'sorting',
  '05-quick-sort',
);

const cases = sortCases(quickSort, {
  sizes: [
    {
      name: 'random 200,000 in O(N log N)',
      input: () => randomInts(200000, -1e9, 1e9),
      limit: 1500,
      hint: 'partition around a pivot',
    },
    {
      name: 'already sorted 200,000',
      input: () => Array.from({ length: 200000 }, (_, i) => i),
      limit: 1500,
      hint: 'always picking the first or last element as the pivot is O(N²) on sorted input; pick a random one',
    },
    {
      name: 'all equal 200,000',
      input: () => new Array<number>(200000).fill(5),
      limit: 1500,
      hint: 'with many equal values, split into less / equal / greater (three-way partition)',
    },
    {
      name: 'few distinct values 200,000',
      input: () => randomInts(200000, 0, 3),
      limit: 1500,
      hint: 'three-way partition',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

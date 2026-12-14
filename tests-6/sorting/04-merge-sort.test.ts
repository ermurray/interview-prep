import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { mergeSort } = await load<typeof import('../../prep-questions-6/sorting/04-merge-sort.ts')>(
  'sorting',
  '04-merge-sort',
);

const cases = sortCases(mergeSort, {
  sizes: [
    {
      name: 'random 200,000 in O(N log N)',
      input: () => randomInts(200000, -1e9, 1e9),
      limit: 1500,
      hint: 'split in half, sort each half, merge',
    },
    {
      name: 'reverse sorted 200,000',
      input: () => Array.from({ length: 200000 }, (_, i) => -i),
      limit: 1500,
      hint: 'merge sort is O(N log N) on every input',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

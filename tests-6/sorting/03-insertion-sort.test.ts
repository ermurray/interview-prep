import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { insertionSort } = await load<
  typeof import('../../prep-questions-6/sorting/03-insertion-sort.ts')
>('sorting', '03-insertion-sort');

const cases = sortCases(insertionSort, {
  sizes: [
    {
      name: 'random 2,000',
      input: () => randomInts(2000, -1e6, 1e6),
      limit: 1000,
      hint: 'O(N²) is fine at this size',
    },
    {
      name: 'already sorted 100,000 in O(N)',
      input: () => Array.from({ length: 100000 }, (_, i) => i),
      limit: 300,
      hint: 'stop shifting as soon as the element is in place',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { bubbleSort } = await load<
  typeof import('../../prep-questions-6/sorting/01-bubble-sort.ts')
>('sorting', '01-bubble-sort');

const cases = sortCases(bubbleSort, {
  sizes: [
    {
      name: 'random 2,000',
      input: () => randomInts(2000, -1e6, 1e6),
      limit: 1000,
      hint: 'O(N²) is fine at this size',
    },
    {
      name: 'already sorted 100,000 stops after one pass',
      input: () => Array.from({ length: 100000 }, (_, i) => i),
      limit: 300,
      hint: 'stop as soon as a pass makes no swaps',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

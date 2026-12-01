import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { selectionSort } = await load<
  typeof import('../../prep-questions-6/sorting/02-selection-sort.ts')
>('sorting', '02-selection-sort');

const cases = sortCases(selectionSort, {
  sizes: [
    {
      name: 'random 2,000',
      input: () => randomInts(2000, -1e6, 1e6),
      limit: 1000,
      hint: 'O(N²) is fine at this size',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

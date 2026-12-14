import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { countingSort } = await load<
  typeof import('../../prep-questions-6/sorting/06-counting-sort.ts')
>('sorting', '06-counting-sort');

const cases = sortCases(countingSort, {
  integersOnly: true,
  sizes: [
    {
      name: 'random 1,000,000 in O(N + range)',
      input: () => randomInts(1000000, -1e6, 1e6),
      limit: 1500,
      hint: 'count each value, then write the values out in order',
    },
    {
      name: 'the whole range: -1,000,000 and 1,000,000',
      input: () => [1000000, -1000000, 0, 1000000],
      limit: 500,
      hint: 'offset by the minimum so negative values get an index',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

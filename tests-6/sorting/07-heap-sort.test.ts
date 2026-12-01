import test from 'node:test';
import { randomInts, sortCases } from '../helpers/sort-cases.ts';
import load from '../helpers/load.ts';

const { heapSort } = await load<typeof import('../../prep-questions-6/sorting/07-heap-sort.ts')>(
  'sorting',
  '07-heap-sort',
);

const cases = sortCases(heapSort, {
  sizes: [
    {
      name: 'random 200,000 in O(N log N)',
      input: () => randomInts(200000, -1e9, 1e9),
      limit: 1500,
      hint: 'build a max-heap, then move the max to the end N times',
    },
    {
      name: 'already sorted 200,000',
      input: () => Array.from({ length: 200000 }, (_, i) => i),
      limit: 1500,
      hint: 'heap sort is O(N log N) on every input',
    },
  ],
});

for (const c of cases) test(c.name, c.run);

// Series 6 · sorting 02 Selection sort
// Difficulty: Easy · Suggested time: 20 minutes
// Builds on: sorting/01
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [2, 1], the function should return [1, 2].
//
// Assumptions:
//   - ARR has between 0 and 2,000 elements, each a finite number.
//
// Target: O(N²) time on every input, at most N swaps.
//
// Concept: build the sorted part from the front. For position 0, scan the whole array for the
// smallest value and swap it into position 0. For position 1, scan the rest for the smallest and swap
// it in, and so on. Everything left of the current position is final. It always does about N²/2
// comparisons, even on sorted input, but only one swap per position, which matters when moving an
// element is expensive. Compare it with bubble sort: both grow a finished part one element per pass,
// but selection sort finds the right element first and moves it once.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const selectionSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { selectionSort };

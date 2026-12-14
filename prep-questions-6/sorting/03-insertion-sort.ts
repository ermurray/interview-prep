// Series 6 · sorting 03 Insertion sort
// Difficulty: Easy · Suggested time: 25 minutes
// Builds on: sorting/02
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [1, 2, 3], the function should return [1, 2, 3].
//
// Assumptions:
//   - ARR has between 0 and 100,000 elements, each a finite number. Random inputs have at most 2,000
//     elements; bigger inputs are already sorted.
//
// Target: O(N²) time in general, O(N) on input that is already (or nearly) sorted.
//
// Concept: how most people sort a hand of cards. The front of the array is sorted; take the next
// element, and slide it left past every bigger element until it sits in the right place. Shift the
// bigger elements one place right as you go (instead of swapping), then drop the element into the gap.
// Stop sliding as soon as the element to the left is not bigger: on sorted input, nothing slides and
// each element costs one comparison. That makes insertion sort the best simple sort for small or
// nearly sorted arrays, and real sort functions switch to it for short pieces.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const insertionSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { insertionSort };

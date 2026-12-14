// Series 6 · sorting 01 Bubble sort
// Difficulty: Easy · Suggested time: 20 minutes
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [], the function should return [].
//
// Assumptions:
//   - ARR has between 0 and 100,000 elements, each a finite number. Random inputs have at most 2,000
//     elements; bigger inputs are already sorted.
//
// Target: O(N²) time in general, O(N) on input that is already sorted. O(1) extra space after the copy.
//
// Concept: the simplest sort to picture. Walk through the array comparing each pair of neighbours,
// and swap them if they are in the wrong order. After one full pass, the largest value has "bubbled"
// to the end, so the next pass can stop one place earlier. Repeat until a pass makes no swaps: then
// everything is in order and you can stop early, which is what makes sorted input O(N). Bubble sort is
// too slow for real use, but it shows the ideas the others build on: comparing, swapping, and a part of
// the array (here, the end) that is already final and grows by one each pass.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const bubbleSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { bubbleSort };

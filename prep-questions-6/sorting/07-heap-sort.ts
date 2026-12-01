// Series 6 · sorting 07 Heap sort
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: sorting/02
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [2, 1], the function should return [1, 2].
//
// Assumptions:
//   - ARR has between 0 and 200,000 elements, each a finite number.
//
// Target: O(N log N) time on every input, O(1) extra space after the copy.
//
// Concept: selection sort with a faster way to find the maximum. A max-heap is a complete binary tree
// stored in an array: the children of index i are at 2i + 1 and 2i + 2, and every parent is at least as
// big as its children, so the maximum is always at index 0. "Sift down" fixes one out-of-place parent:
// swap it with its larger child until it is bigger than both children, which takes O(log N) steps.
// Build the heap by sifting down every parent, from the last one (index N/2 - 1) back to the root. Then
// repeat N times: swap the root (the maximum) with the last element of the heap, shrink the heap by one
// so that maximum is final, and sift the new root down. This heap is the same structure as a priority
// queue, which JavaScript does not have built in.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const heapSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { heapSort };

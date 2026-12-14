// Series 6 · sorting 05 Quick sort
// Difficulty: Medium · Suggested time: 40 minutes
// Builds on: sorting/04
//
// Return a new array with the numbers of ARR in ascending order. Do not change ARR, and do not use
// the built-in sort (the tests switch it off).
//
// For example:
//   - given [5, 2, 4, 6, 1, 3], the function should return [1, 2, 3, 4, 5, 6];
//   - given [3, 3, 3], the function should return [3, 3, 3].
//
// Assumptions:
//   - ARR has between 0 and 200,000 elements, each a finite number. Inputs include random, already
//     sorted, all-equal and few-distinct arrays.
//
// Target: O(N log N) expected time on every kind of input, sorting in place (in a copy).
//
// Concept: divide and conquer the other way round from merge sort: do the work before recursing. Pick
// a pivot value and partition: rearrange so everything smaller is on the left and everything larger on
// the right. The pivot is now final; sort the left and right parts the same way. If the pivot splits
// the array roughly in half, it is O(N log N). Two traps make it O(N²). Always choosing the first or
// last element as the pivot splits sorted input into 0 and N - 1 elements every time (the recursion
// then nests N deep, so you see "Maximum call stack size exceeded"): choose a random position instead. And with many equal values, a two-way split keeps putting them all on one side:
// partition into three parts (less than, equal to, greater than the pivot), and only recurse into the
// less and greater parts. The equal part is already in place.
//
// example input: [5, 2, 4, 6, 1, 3]
// example output: [1, 2, 3, 4, 5, 6]

const quickSort = (arr: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { quickSort };

// Series 5 · 1.8 Distinct absolute values
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: the caterpillar method: two pointers moving in from both ends.)
//
// A non-empty array A of N integers is given, sorted in non-decreasing order. Its absolute distinct count
// is the number of different absolute values among its elements.
//
// For example, for A = [-5, -3, -1, 0, 3, 6] the absolute values are 5, 3, 1, 0, 3, 6, so there are 5
// different ones: 0, 1, 3, 5 and 6.
//
// Write a function:
//
//   distinctAbsoluteValues(A)
//
// that, given a sorted array A of N integers, returns the absolute distinct count of A.
//
// For example:
//   - given A = [-5, -3, -1, 0, 3, 6], the function should return 5, as explained above;
//   - given A = [-1, -1, 1, 1], the function should return 1.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..100,000];
//   - each element of array A is an integer within the range [-2,147,483,648..2,147,483,647];
//   - A is sorted in non-decreasing order.
//
// Target: O(N) time, O(1) extra space. A Set of absolute values is O(N) space: mention it, then use two
// pointers. The largest absolute value is always at one of the ends; count it, skip every copy of it from
// both ends, and repeat.
//
// example input: [-5, -3, -1, 0, 3, 6]
// example output: 5

const distinctAbsoluteValues = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { distinctAbsoluteValues };

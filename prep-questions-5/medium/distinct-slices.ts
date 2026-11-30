// Series 5 · 1.10 Count distinct slices
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: the caterpillar method (sliding window). Compare series 1
// medium/longest-unique-substring.)
//
// An integer M and an array A of N integers are given, where every element is between 0 and M. A slice
// (P, Q), where 0 <= P <= Q < N, is distinct if no value appears in it more than once.
//
// For example, for M = 3 and A = [1, 2, 1, 3] there are 8 distinct slices:
//   (0, 0), (0, 1), (1, 1), (1, 2), (1, 3), (2, 2), (2, 3), (3, 3).
// Slices (0, 2) and (0, 3) are not distinct, because they contain 1 twice.
//
// Write a function:
//
//   distinctSlices(M, A)
//
// that, given an integer M and an array A, returns the number of distinct slices. If the number is
// greater than 1,000,000,000, the function should return 1,000,000,000.
//
// For example:
//   - given M = 3 and A = [1, 2, 1, 3], the function should return 8, as explained above;
//   - given M = 0 and A = [0, 0, 0], the function should return 3 (only the single-element slices).
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..100,000];
//   - M is an integer within the range [0..100,000];
//   - each element of array A is an integer within the range [0..M].
//
// Target: O(N + M) time. Pattern: for each right end, the slices ending there are exactly those starting
// from the left edge of the window onwards: add (right - left + 1). Remember the cap.
//
// example input: 3, [1, 2, 1, 3]
// example output: 8

const distinctSlices = (M: number, A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { distinctSlices };

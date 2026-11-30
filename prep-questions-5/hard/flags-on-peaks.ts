// Series 5 · 1.14 Flags on peaks
// Difficulty: Hard · Suggested time: 60 minutes
// (New in series 5. Concept: bounding the answer by √N, then binary search or a direct check.)
//
// An array A of N integers is given. A peak is an index i with 0 < i < N - 1 and A[i - 1] < A[i] > A[i + 1].
//
// You have some number of flags to plant on peaks. If you take K flags, any two planted flags must be at
// least K indices apart. You don't have to plant every flag you take, but the score is the number you
// actually plant.
//
// For example, for A = [0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0] the peaks are at 1, 3, 5, 7 and 9:
//   - taking 2 flags, plant them at 1 and 3 (distance 2): 2 planted;
//   - taking 3 flags, plant them at 1, 5 and 9 (distance 4 each): 3 planted;
//   - taking 4 flags, they must be 4 apart, so only 1, 5 and 9 fit: 3 planted.
// The best is 3.
//
// Write a function:
//
//   flagsOnPeaks(A)
//
// that, given an array A of N integers, returns the maximal number of flags that can be planted.
//
// For example:
//   - given A = [0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0], the function should return 3, as explained above;
//   - given A = [0, 1, 0, 1, 0], the function should return 2 (2 flags, 2 apart);
//   - given A = [1], the function should return 0.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..400,000];
//   - each element of array A is an integer within the range [0..1,000,000,000].
//
// Target: O(N) time. Key fact: K flags need about K * K indices, so K is never more than about √N. Check
// each K (or binary-search K) greedily: plant on the first peak, then on every peak at least K further on.
//
// example input: [0, 2, 0, 2, 0, 2, 0, 2, 0, 2, 0]
// example output: 3

const flagsOnPeaks = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { flagsOnPeaks };

// Series 5 · 1.12 Fibonacci frog
// Difficulty: Hard · Suggested time: 60 minutes
// (New in series 5. Concept: breadth-first search where the moves are Fibonacci numbers.)
//
// A frog wants to cross a river. It starts on the bank at position -1 and wants to reach the opposite
// bank at position N. Between them, positions 0 to N - 1 are described by an array A: A[i] = 1 means a
// leaf floats at position i, and A[i] = 0 means open water.
//
// The frog can only jump forward, and only by a distance that is a Fibonacci number: 1, 2, 3, 5, 8, 13,
// 21, ... It may land only on a leaf or on the far bank.
//
// For example, for A = [0, 1, 0, 0, 1, 0] (N = 6) the frog needs to cover a distance of 7, which is not a
// Fibonacci number, so one jump is not enough. Two jumps work: -1 -> 4 (distance 5) and 4 -> 6
// (distance 2). The answer is 2.
//
// Write a function:
//
//   fibonacciFrog(A)
//
// that, given an array A of N integers, returns the minimal number of jumps the frog needs to reach the
// other bank, or -1 if it cannot.
//
// For example:
//   - given A = [0, 1, 0, 0, 1, 0], the function should return 2, as explained above;
//   - given A = [], the function should return 1 (the banks are 1 apart);
//   - given A = [0, 0, 0, 0, 0], the function should return -1 (6 is not a Fibonacci number and there
//     are no leaves).
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..100,000];
//   - each element of array A is either 0 or 1.
//
// Target: O(N log N) time: there are only about 25 Fibonacci numbers up to 100,001, so each position has
// about 25 moves. Pattern: BFS from the start; the first time you reach the far bank is the minimum.
//
// example input: [0, 1, 0, 0, 1, 0]
// example output: 2

const fibonacciFrog = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { fibonacciFrog };

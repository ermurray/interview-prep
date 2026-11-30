// Series 5 · 1.7 Count non-divisors
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: counting divisors with a sieve-style loop over multiples.)
//
// An array A of N positive integers is given. For each element A[i], count how many elements of the array
// (including A[i] itself) are NOT divisors of A[i].
//
// For example, for A = [4, 2, 1, 8, 3]:
//   - 4: its divisors in A are 4, 2 and 1, so 2 elements (8 and 3) are non-divisors;
//   - 2: divisors 2 and 1, so 3 non-divisors;
//   - 1: only 1 divides it, so 4 non-divisors;
//   - 8: divisors 4, 2, 1 and 8, so 1 non-divisor;
//   - 3: divisors 1 and 3, so 3 non-divisors.
//
// Write a function:
//
//   nonDivisors(A)
//
// that, given an array A of N positive integers, returns an array of N integers: the number of
// non-divisors of each element.
//
// For example:
//   - given A = [4, 2, 1, 8, 3], the function should return [2, 3, 4, 1, 3];
//   - given A = [2, 2, 2], the function should return [0, 0, 0].
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..50,000];
//   - each element of array A is an integer within the range [1..2 * N].
//
// Target: O(N log N) time. Trap: comparing every pair is O(N²), 2.5 billion checks. Instead count how often
// each value appears, then for each value d that appears, add its count to every multiple of d.
//
// example input: [4, 2, 1, 8, 3]
// example output: [2, 3, 4, 1, 3]

const nonDivisors = (A: number[]): number[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { nonDivisors };

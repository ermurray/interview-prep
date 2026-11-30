// Series 5 · 1.9 Count triangles
// Difficulty: Medium · Suggested time: 45 minutes
// (New in series 5. Concept: sort, then the caterpillar method.)
//
// An array A of N positive integers is given. A triplet of indices (P, Q, R), where 0 <= P < Q < R < N,
// is triangular if the three lengths A[P], A[Q] and A[R] can form a triangle:
//   A[P] + A[Q] > A[R],  A[Q] + A[R] > A[P]  and  A[R] + A[P] > A[Q].
//
// For example, for A = [4, 6, 3, 7] the triangular triplets are the ones with lengths (4, 6, 3),
// (6, 3, 7) and (4, 6, 7). Lengths (4, 3, 7) are not a triangle, because 4 + 3 is not greater than 7.
//
// Write a function:
//
//   countTriangles(A)
//
// that, given an array A of N positive integers, returns the number of triangular triplets.
//
// For example:
//   - given A = [4, 6, 3, 7], the function should return 3, as explained above;
//   - given A = [1, 2, 3], the function should return 0 (1 + 2 is not greater than 3);
//   - given A = [], the function should return 0.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..1,000];
//   - each element of array A is an integer within the range [1..1,000,000,000].
//
// Target: O(N²) time. Pattern: sort; once x <= y <= z, only x + y > z needs checking. For each x, move y
// forward, and z only ever moves forward too, so each x costs O(N). Three nested loops are O(N³).
//
// example input: [4, 6, 3, 7]
// example output: 3

const countTriangles = (A: number[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { countTriangles };

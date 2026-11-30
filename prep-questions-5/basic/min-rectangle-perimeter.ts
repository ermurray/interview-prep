// Series 5 · 1.2 Minimum rectangle perimeter
// Difficulty: Easy · Suggested time: 30 minutes
// (New in series 5. Concept: the factor pair closest to √N.)
//
// A garden bed must be a rectangle with whole-number sides A and B and an area of exactly N square
// metres (A * B = N). Its perimeter is 2 * (A + B). Edging is expensive, so the perimeter should be as small
// as possible.
//
// For example, for N = 30 the possible beds are:
//   - 1 x 30, perimeter 62;
//   - 2 x 15, perimeter 34;
//   - 3 x 10, perimeter 26;
//   - 5 x 6, perimeter 22.
//
// Write a function:
//
//   minRectanglePerimeter(N)
//
// that, given an integer N, returns the minimal perimeter of any rectangle with area exactly N.
//
// For example:
//   - given N = 30, the function should return 22, as explained above;
//   - given N = 36, the function should return 24 (a 6 x 6 square);
//   - given N = 101, the function should return 204 (101 is prime, so the only bed is 1 x 101).
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [1..1,000,000,000].
//
// Target: O(√N) time. Pattern: start at floor(√N) and walk down to the first divisor.
//
// example input: 30
// example output: 22

const minRectanglePerimeter = (N: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { minRectanglePerimeter };

// Series 5 · 1.4 Lamps around a circle
// Difficulty: Easy · Suggested time: 30 minutes
// (New in series 5. Concept: greatest common divisor (Euclid's algorithm).)
//
// N lamps stand in a circle, numbered 0 to N - 1. A robot starts at lamp 0 and switches it on. It then
// repeatedly moves M lamps forward around the circle (after lamp N - 1 comes lamp 0) and switches on the
// lamp it reaches. It stops as soon as it reaches a lamp that is already on.
//
// For example, for N = 10 and M = 4 the robot switches on lamps 0, 4, 8, 2, 6, then reaches lamp 0 again
// and stops. 5 lamps end up on.
//
// Write a function:
//
//   circleStops(N, M)
//
// that, given two positive integers N and M, returns the number of lamps the robot switches on.
//
// For example:
//   - given N = 10 and M = 4, the function should return 5, as explained above;
//   - given N = 7 and M = 3, the function should return 7 (every lamp);
//   - given N = 6 and M = 6, the function should return 1 (it comes straight back to lamp 0).
//
// Write an efficient algorithm for the following assumptions:
//   - N and M are integers within the range [1..1,000,000,000].
//
// Target: O(log(N + M)) time. Trap: simulating the robot takes up to N steps, a billion for the largest
// inputs. The answer is N / gcd(N, M).
//
// example input: 10, 4
// example output: 5

const circleStops = (N: number, M: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { circleStops };

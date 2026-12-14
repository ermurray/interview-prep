// Series 6 · recursion 08 Tower of Hanoi
// Difficulty: Hard · Suggested time: 45 minutes
//
// There are three pegs, A, B and C. N disks of different sizes start on peg A, largest at the
// bottom. Move all of them to peg C, one disk at a time, never putting a disk on top of a smaller one.
//
// Write a function that, given N, returns the list of moves that does this in the fewest moves
// (2^N - 1). Each move is [from, to], for example ['A', 'C'].
//
// For example:
//   - given N = 1, the function should return [['A', 'C']];
//   - given N = 2, the function should return [['A', 'B'], ['A', 'C'], ['B', 'C']];
//   - given N = 0, the function should return [].
//
// Assumptions:
//   - N is an integer within the range [0..20].
//
// Target: O(2^N) time (one step per move), O(N) recursion depth.
//
// Concept: the classic example of trusting the recursion. To move N disks from A to C: first move
// the top N - 1 disks out of the way, from A to B (using C as the spare); then move the biggest disk
// from A to C; then move the N - 1 disks from B onto it at C (using A as the spare). The two "move
// N - 1 disks" steps are the same problem, smaller, with the pegs given different roles, so the helper
// takes the number of disks plus which peg is from, to and spare. You never need to picture all the
// moves at once; the base case (0 disks: do nothing) and the three steps are enough.
//
// example input: 2
// example output: [['A', 'B'], ['A', 'C'], ['B', 'C']]

const hanoi = (n: number): [string, string][] => {
  // your solution here
  throw new Error('Not implemented');
};

export { hanoi };

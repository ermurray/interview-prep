// Series 6 · backtracking 08 N-queens
// Difficulty: Hard · Suggested time: 45 minutes
// Builds on: backtracking/02
//
// Place N queens on an N × N chessboard so that no two attack each other: no two share a row, a
// column or a diagonal. Given N, return how many different ways there are to do it.
//
// For example:
//   - given N = 4, the function should return 2;
//   - given N = 8, the function should return 92;
//   - given N = 2 or N = 3, the function should return 0.
//
// Assumptions:
//   - N is within the range [1..10].
//
// Target: N = 10 in well under a second. Checking every placement of N queens on N² squares is
// hopeless; check each queen as you place it.
//
// Concept: every row must hold exactly one queen, so place them one row at a time: for row r, try
// each column c, and only go on to row r + 1 if (r, c) is safe. This is a permutation of columns with
// pruning. "Safe" means no earlier queen is in column c, or on either diagonal. Every square on one
// diagonal has the same r - c, and every square on the other has the same r + c, so three Sets
// (columns, r - c, r + c) answer "is this square attacked?" in O(1). Add to the sets before going
// deeper and remove afterwards. Reaching row N means every queen is placed: count 1.
//
// example input: 4
// example output: 2

const nQueens = (n: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { nQueens };

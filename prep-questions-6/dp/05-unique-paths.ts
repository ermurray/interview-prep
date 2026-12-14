// Series 6 · dp 05 Unique paths in a grid
// Difficulty: Medium · Suggested time: 30 minutes
// Builds on: dp/03
//
// A GRID has R rows and C columns. A cell holding 1 is blocked, 0 is open. Starting in the top-left
// cell and moving only right or down, through open cells, count the different paths to the
// bottom-right cell. Return the count mod 1,000,000,007. If the start or end is blocked, there are 0
// paths. Do not change GRID.
//
// For example:
//   - given [[0, 0, 0], [0, 1, 0], [0, 0, 0]] (centre blocked), the function should return 2;
//   - given a 3 × 3 grid with nothing blocked, the function should return 6;
//   - given [[0]], the function should return 1.
//
// Assumptions:
//   - R and C are within the range [1..100].
//
// Target: O(R × C) time, O(C) extra space.
//
// Concept: a 2-D DP. The only ways into cell (r, c) are from the cell above and from the cell to the
// left, so paths(r, c) = paths(r - 1, c) + paths(r, c - 1), and a blocked cell has 0 paths. The start
// has 1. Fill the table row by row, left to right, so both cells you need are always filled already.
// Each row only reads the row above it, so one array of length C, updated in place, is enough: before
// you update row[c], it still holds the value from the row above. Paths through one cell add up, and
// counting is about adding the ways from every possible previous step: the same idea as climbing stairs.
//
// example input: [[0, 0, 0], [0, 1, 0], [0, 0, 0]]
// example output: 2

const uniquePaths = (grid: number[][]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { uniquePaths };

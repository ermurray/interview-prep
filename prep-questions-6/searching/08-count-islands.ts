// Series 6 · searching 08 Count islands (DFS)
// Difficulty: Hard · Suggested time: 35 minutes
// Builds on: searching/07
//
// A GRID is a list of equal-length strings of '1' (land) and '0' (water). An island is a group of
// land cells connected up, down, left or right (not diagonally). Return the number of islands. Do not
// change GRID.
//
// For example:
//   - given ['11000', '11000', '00100', '00011'], the function should return 3;
//   - given ['101', '010', '101'], the function should return 5;
//   - given [], the function should return 0.
//
// Assumptions:
//   - GRID has between 0 and 1,000 rows and columns.
//
// Target: O(rows × columns) time.
//
// Concept: counting connected components with depth-first search (DFS). Scan every cell. When you
// find land you have not visited yet, that is a new island: add 1, then visit every land cell connected
// to it and mark them visited, so the rest of that island is never counted again. DFS goes as deep as
// it can before backing up. The recursive version (visit a cell, then call itself on each neighbour) is
// the shortest to write, but on a 1,000 × 1,000 island the calls nest up to a million deep and overflow
// the stack. Use your own stack instead: push the first cell, then pop a cell, push its unvisited land
// neighbours, and repeat until the stack is empty. Swapping the stack for a queue turns this into BFS,
// and the count is the same. As in searching/07, marking visited cells in one flat array (index
// r × columns + c) is much faster than a Set of "r,c" strings.
//
// example input: ['11000', '11000', '00100', '00011']
// example output: 3

const countIslands = (grid: string[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { countIslands };

// Series 6 · searching 07 Shortest path in a grid (BFS)
// Difficulty: Hard · Suggested time: 40 minutes
//
// A GRID is a list of equal-length strings: '.' is open and '#' is a wall. Moving one cell up, down,
// left or right counts as one step, and you can only stand on open cells. Return the fewest steps from
// the top-left cell to the bottom-right cell, or -1 if it can't be reached (including when either
// corner is a wall). Do not change GRID.
//
// For example:
//   - given ['..#', '#..', '#..'], the function should return 4;
//   - given ['.'], the function should return 0;
//   - given ['.#.', '##.', '...'], the function should return -1.
//
// Assumptions:
//   - GRID has between 1 and 1,000 rows and columns.
//
// Target: O(rows × columns) time.
//
// Concept: breadth-first search (BFS) finds shortest paths when every step costs the same. Start with
// a queue holding only the start cell, at distance 0. Repeatedly take the cell at the front of the
// queue and add each open neighbour that has not been seen yet, at one more than the current distance.
// Cells come out of the queue in order of distance: all cells 1 step away, then all 2 steps away, and so
// on, so the first time you reach a cell is by a shortest path. Mark cells as seen when you add them
// (not when you take them out), or the same cell gets added many times. A plain array works as the
// queue, but array.shift() may move every remaining element on each call; an array plus a "head" index
// that moves forward is guaranteed O(1). Turning (r, c) into one number, r × columns + c, lets one flat
// array hold the seen marks or distances, which is faster than a Set of "r,c" strings.
//
// example input: ['..#', '#..', '#..']
// example output: 4

const shortestPath = (grid: string[]): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { shortestPath };

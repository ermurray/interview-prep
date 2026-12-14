// Series 6 · backtracking 07 Word search
// Difficulty: Medium · Suggested time: 40 minutes
//
// A BOARD is a grid of single letters. Given a BOARD and a WORD, return true if the word can be
// spelled by a path through the grid: start at any cell, and each next letter is in a cell directly
// up, down, left or right of the previous one (not diagonal). A cell can be used at most once in the
// path. The board must be the same when the function returns.
//
// For example, for this board:
//     A B C E
//     S F C S
//     A D E E
//   - WORD = 'ABCCED' -> true;
//   - WORD = 'SEE' -> true;
//   - WORD = 'ABCB' -> false (it would need the B cell twice).
//
// Assumptions:
//   - the board is between 1 × 1 and 6 × 6, and WORD has between 1 and 15 letters.
//
// Target: O(cells × 3^L) in the worst case, where L is the word length (each step has at most 3
// unvisited neighbours); much less in practice, because wrong paths die after a letter or two.
//
// Concept: depth-first search with backtracking on a grid. From each starting cell, try to match
// the word letter by letter: if the cell is off the board, already used, or the wrong letter, this path
// fails; otherwise mark the cell used, try all four neighbours for the next letter, then unmark it. The
// undo step is what lets a different path use that cell later. A common way to mark a cell is to
// overwrite its letter with something like '#' and put it back afterwards. Return true as soon as any
// path reaches the end of the word, so the search stops there.
//
// example input: [['A','B','C','E'],['S','F','C','S'],['A','D','E','E']], 'ABCCED'
// example output: true

const wordSearch = (board: string[][], word: string): boolean => {
  // your solution here
  throw new Error('Not implemented');
};

export { wordSearch };

// Series 6 · dp 06 0/1 knapsack
// Difficulty: Medium · Suggested time: 40 minutes
// Builds on: dp/04
//
// There are N items; item i weighs WEIGHTS[i] and is worth VALUES[i]. A bag holds at most CAPACITY
// total weight. Choose items, each at most once, to get the most total value without going over the
// capacity. Return that value. Do not change the inputs.
//
// For example:
//   - given WEIGHTS = [1, 3, 4, 5], VALUES = [1, 4, 5, 7], CAPACITY = 7, the function should return 9
//     (the items weighing 3 and 4);
//   - given WEIGHTS = [3, 2, 2], VALUES = [5, 3, 3], CAPACITY = 4, the function should return 6;
//   - given CAPACITY = 0, the function should return 0.
//
// Assumptions:
//   - N is within the range [0..100]; weights are within [1..100] and values within [1..10,000];
//   - CAPACITY is within the range [0..10,000].
//
// Target: O(N × CAPACITY) time, O(CAPACITY) space.
//
// Concept: take-or-skip again, but now the choice depends on how much room is left, so the table has
// a second dimension. best[c] = the most value that fits in capacity c using the items seen so far.
// Adding item i either leaves best[c] alone (skip it) or gives best[c - weight] + value (take it, using
// the best answer for the room that is left). Process the items one at a time; for each, update
// best[c] for every capacity. Loop c from CAPACITY down to the weight: going downwards means
// best[c - weight] still holds the answer from before this item, so each item is used at most once.
// Looping upwards would let one item be taken again and again; that is the "unbounded" knapsack, the
// same table as coin change.
//
// example input: [1, 3, 4, 5], [1, 4, 5, 7], 7
// example output: 9

const knapsack = (weights: number[], values: number[], capacity: number): number => {
  // your solution here
  throw new Error('Not implemented');
};

export { knapsack };

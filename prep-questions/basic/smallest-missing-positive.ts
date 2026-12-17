// 1.4 Smallest missing positive
// Difficulty: Easy · Suggested time: 30 minutes
//
// Write a function:
//
//   smallestMissingPositive(A)
//
// that, given an array A of N integers, returns the smallest positive integer (greater than 0) that does
// not occur in A. The array may contain negative numbers, zeros and duplicates, in any order.
//
// For example:
//   - given A = [1, 3, 6, 4, 1, 2], the function should return 5;
//   - given A = [1, 2, 3], the function should return 4;
//   - given A = [-1, -3], the function should return 1.
//
// Write an efficient algorithm for the following assumptions:
//   - N is an integer within the range [0..100,000];
//   - each element of array A is an integer within the range [-1,000,000..1,000,000].
//
// Target: O(N) time.
//
// example input: [1, 3, 6, 4, 1, 2]
// example output: 5
// example input: [-1, -3]
// example output: 1

// niave approach
// const smallestMissingPositive = (array) => {
//   let smallest = 1;
//   const sortedNonNeg = array.sort((a, b) => a - b).filter((el) => el >= 0);

//   for (const num of sortedNonNeg) {
//     if (sortedNonNeg.some((n) => n === smallest)) {
//       smallest += 1;
//     } else {
//       return smallest;
//     }
//   }

//   return smallest;
// };

const smallestMissingPositive = (array: number[]): number => {
  const seen = new Set(array);

  let i = 1;
  while (seen.has(i)) {
    i += 1;
  }
  return i;
};

export { smallestMissingPositive };

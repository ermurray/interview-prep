// Series 6 · lodash 02 uniq / uniqBy
// Difficulty: Easy · Suggested time: 20 minutes
//
// Write two functions. Neither changes its input.
//   - uniq(ARR): a new array of ARR's values with duplicates removed, keeping the first occurrence of
//     each, in the original order. Values are compared like a Set compares them: NaN equals NaN, 0
//     equals -0, 1 is not '1', and objects are equal only if they are the same object.
//   - uniqBy(ARR, KEY): the same, but two elements count as duplicates when KEY gives the same result
//     for both. Call KEY once per element.
//
// For example:
//   - uniq([2, 1, 2, 3, 1]) should return [2, 1, 3];
//   - uniqBy([2.1, 1.2, 2.3], Math.floor) should return [2.1, 1.2];
//   - uniqBy(users, (u) => u.id) keeps the first user with each id.
//
// Assumptions:
//   - ARR has between 0 and 1,000,000 elements.
//
// Target: O(N) time.
//
// Concept: "have I seen this before?" is a Set lookup, O(1). Checking result.includes(x) for each
// element works but is O(N²). Keep a Set of what you have seen and add an element to the result only
// the first time you see it. A Set already compares values the way this question asks (NaN equals
// NaN) and remembers the order things were added. For uniqBy, put the KEYS in the Set, not the
// elements. Once uniqBy exists, uniq is just uniqBy with a key function that returns the element
// itself: write the general one and build the special case from it.
//
// example input: [2, 1, 2, 3, 1]
// example output: [2, 1, 3]

const uniq = <T>(arr: T[]): T[] => {
  // your solution here
  throw new Error('Not implemented');
};

const uniqBy = <T>(arr: T[], key: (item: T) => unknown): T[] => {
  // your solution here
  throw new Error('Not implemented');
};

export { uniq, uniqBy };

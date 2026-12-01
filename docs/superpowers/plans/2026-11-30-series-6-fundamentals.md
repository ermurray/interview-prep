# Series 6 (Fundamentals) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add series 6: 52 fundamentals questions in 6 topic folders (recursion, backtracking, dp, sorting, searching, lodash), each numbered easy → hard, with tests.

**Architecture:** Same shape as series 5: stubs in `prep-questions-6/<topic>/NN-name.ts`, tests in `tests-6/<topic>/NN-name.test.ts` loading stubs through `tests-6/helpers/load.ts`. The runner, lint globs, tsconfig and `check-unanswered` are directory-driven and need no changes. Reference solutions live in the session scratchpad (`solutions-6/`, same layout), never in the repo; tests are verified against them with `SOLUTIONS_DIR`.

**Tech Stack:** TypeScript run directly by Node 24 (type stripping), `node:test`, `node:assert/strict`, ESLint (Airbnb), Prettier.

**Spec:** `docs/superpowers/specs/2026-11-30-series-6-and-advent-of-code-design.md`

## Global Constraints

- Work in `/Users/ermurray/projects/practice/interviews-main` on branch `series-6`.
- Node-runnable TypeScript only (`erasableSyntaxOnly`): no enum, namespace or parameter properties. Relative imports end in `.ts`.
- Stub body is exactly `// your solution here` then `throw new Error('Not implemented');` (constructors: no throw). One named `export { ... };` line at the bottom, no default export.
- Header format: `// Series 6 · <topic> NN <Title>`, `// Difficulty: Easy|Medium|Hard · Suggested time: 30|45|60 minutes`, `// Builds on: <topic>/NN` where it does, the problem, examples, constraints, `Target:` line, then a `// Concept:` paragraph in prose only (no code, no pseudocode of the answer).
- Types that are part of the question (like `NestedArray`) are type aliases in the stub file, exported if the test needs them.
- No solution code in the repo. Reference solutions only in `$SCRATCH/solutions-6/`.
- Sorting tests must fail if the solution calls `Array.prototype.sort`, `Array.prototype.toSorted` or `TypedArray.prototype.sort`; `flattenDeep` tests fail on `Array.prototype.flat`/`flatMap`; `cloneDeep` tests fail on `structuredClone`; `groupBy` tests fail on `Object.groupBy`/`Map.groupBy`.
- Speed tests use `Date.now()` with generous limits (≥ 5× the reference time, at least 100ms) and a message that names the slow pattern, as in series 5.

## Review Focus

1. **The guard helper leaks:** if a guarded built-in is not restored after a test (including when the solution throws), later tests in the run break. → `tests-6/helpers/forbid.ts` restores in `finally`; Task 1 has a test for restore-after-throw.
2. **Mutating the input:** every array/object question has an "input is not changed" test.
3. **Stubs that pass a test by accident** (e.g. a test asserting a throw, or `[]` expected for empty input with an `assert.throws`-style check): Task 8 runs every test against the stubs and only structural tests may pass.
4. **Order-insensitive outputs** (subsets, permutations, combinations, parentheses): tests sort results before comparing, so any valid order passes; a test also checks there are no duplicates.
5. **Recursion depth:** questions whose big test would overflow the stack with naive recursion (`dp/02` n = 1,000,000, `searching/08` 1000×1000 all land) say so in the Concept section, so a stack overflow reads as the lesson, not as a broken test.

---

### Task 1: Scaffolding (load helper, built-in guard, scripts, README)

**Files:**

- Create: `tests-6/helpers/load.ts` (copy of `tests-5/helpers/load.ts`, path `prep-questions-6`)
- Create: `tests-6/helpers/forbid.ts`
- Helper check: `$SCRATCH/forbid-check.ts` (kept out of the repo; the runner only runs `*.test.ts` under section folders, and `helpers/` is not a section)
- Modify: `package.json` (add `test:6`, `test:6:list`), `README.md` (intro paragraph, layout block, series 6 table, running-tests examples), `run-tests.ts` header comment (add `-s 6` example)

**Interfaces:**

- Produces: `load<T>(section: string, name: string): Promise<T>`; `withForbidden<R>(names: ForbiddenName[], fn: () => R): R` where `type ForbiddenName = 'Array.prototype.sort' | 'Array.prototype.toSorted' | 'TypedArray.prototype.sort' | 'Array.prototype.flat' | 'Array.prototype.flatMap' | 'structuredClone' | 'Object.groupBy' | 'Map.groupBy'`. While `fn` runs, each named built-in is replaced by a function throwing `Error('<name> is not allowed in this question: write it yourself')`; all are restored in `finally`.

- [ ] Step 1: Write `forbid.ts` and the scratchpad check: calling `[2,1].sort()` inside `withForbidden(['Array.prototype.sort'], ...)` throws the message; after it returns, and after `fn` throws, `[2,1].sort()` works again.
- [ ] Step 2: Run `node $SCRATCH/forbid-check.ts`; expected: all asserts pass.
- [ ] Step 3: Scripts + README + run-tests comment. README series 6 table lists the 6 topics with their question names.
- [ ] Step 4: `npm run typecheck && npm run lint` clean.
- [ ] Step 5: Commit `Add series 6 scaffolding`.

### Tasks 2–7: one task per topic

Each topic task follows the same steps:

- [ ] Step 1: Write the reference solutions in `$SCRATCH/solutions-6/<topic>/`.
- [ ] Step 2: Write the tests in `tests-6/<topic>/` (assertions listed below plus examples and edge cases).
- [ ] Step 3: Run `SOLUTIONS_DIR=$SCRATCH/solutions-6 node run-tests.ts -s 6 <topic>`; expected: all pass.
- [ ] Step 4: Write the stubs in `prep-questions-6/<topic>/`.
- [ ] Step 5: Run `node run-tests.ts -s 6 <topic>`; expected: every test fails as _Not answered yet_.
- [ ] Step 6: `npm run typecheck`, `npx eslint prep-questions-6 tests-6`, `npx prettier --check prep-questions-6 tests-6`, `node scripts/check-unanswered.ts` clean.
- [ ] Step 7: Commit `Add series 6 <topic>`.

#### Task 2: recursion

| File              | Signature                                                                                                                        | Key tests                                                                                                          |
| ----------------- | -------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| 01-sum-to-n       | `sumToN(n: number): number`                                                                                                      | 0 → 0, 5 → 15, 10,000 → 50,005,000                                                                                 |
| 02-factorial      | `factorial(n: number): bigint`                                                                                                   | 0 → 1n, 5 → 120n, 25 → 15511210043330985984000000n                                                                 |
| 03-reverse-string | `reverseString(s: string): string`                                                                                               | '' → '', 'abc' → 'cba', length 5,000                                                                               |
| 04-is-palindrome  | `isPalindrome(s: string): boolean`                                                                                               | ignores case and non-alphanumerics: 'A man, a plan, a canal: Panama' → true; '' → true                             |
| 05-fast-power     | `fastPower(base: bigint, exp: bigint, mod: bigint): bigint`                                                                      | (2n, 10n, 1000n) → 24n; exp 0 → 1n % mod; exp 10n**15n runs < 50ms (O(log exp))                                    |
| 06-max-depth      | `maxDepth(arr: NestedArray<number>): number`; `type NestedArray<T> = (T \| NestedArray<T>)[]`                                    | [] → 1, [1,[2,[3]]] → 3, [[], [[]]] → 3                                                                            |
| 07-nested-sum     | `nestedSum(value: Nested): number`; `type Nested = number \| string \| boolean \| null \| Nested[] \| { [key: string]: Nested }` | sums numbers only, at any depth, in arrays and objects                                                             |
| 08-tower-of-hanoi | `hanoi(n: number): [string, string][]` (pegs 'A' → 'C' via 'B')                                                                  | n=1 → [['A','C']]; n=3 exact 7 moves; n=10 has 1023 moves and replaying them is legal and ends with all disks on C |

#### Task 3: backtracking

| File                    | Signature                                                                                                                 | Key tests                                                                    |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| 01-subsets              | `subsets(nums: number[]): number[][]`                                                                                     | [] → [[]]; [1,2,3] → 8 subsets (compared order-insensitively); no duplicates |
| 02-permutations         | `permutations(nums: number[]): number[][]`                                                                                | [1,2,3] → 6; [] → [[]]; 8 items → 40,320 distinct                            |
| 03-permutations-unique  | `permutationsUnique(nums: number[]): number[][]`                                                                          | [1,1,2] → 3; [2,2,2] → 1                                                     |
| 04-combinations         | `combinations(n: number, k: number): number[][]` (numbers 1..n, each combo ascending)                                     | (4,2) → 6; (5,0) → [[]]; (20,10) → 184,756                                   |
| 05-combination-sum      | `combinationSum(candidates: number[], target: number): number[][]` (reuse allowed, combos ascending, no duplicate combos) | ([2,3,6,7],7) → [[2,2,3],[7]]; ([2],1) → []                                  |
| 06-generate-parentheses | `generateParentheses(n: number): string[]`                                                                                | 0 → ['']; 3 → 5 strings; 10 → 16,796                                         |
| 07-word-search          | `wordSearch(board: string[][], word: string): boolean`                                                                    | classic ABCCED/SEE/ABCB cases; a cell can't be reused                        |
| 08-n-queens             | `nQueens(n: number): number` (count of solutions)                                                                         | 1 → 1, 2 → 0, 4 → 2, 8 → 92, 10 → 724 within 1s                              |
| 09-next-permutation     | `nextPermutation(nums: number[]): number[]` (new array; last permutation wraps to ascending)                              | [1,2,3] → [1,3,2]; [3,2,1] → [1,2,3]; [1,1,5] → [1,5,1]; input unchanged     |

#### Task 4: dp

| File               | Signature                                                                                  | Key tests                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------- |
| 01-fib-memo        | `fib(n: number): number`                                                                   | 0 → 0, 1 → 1, 10 → 55, 78 → 8944394323791464 within 50ms (naive is exponential)  |
| 02-fib-bottom-up   | `fibMod(n: number): number` (mod 1,000,000,007)                                            | 10 → 55, 100 → 687995182, 1,000,000 within 200ms (recursion overflows the stack) |
| 03-min-cost-stairs | `minCostStairs(cost: number[]): number` (start at step 0 or 1, climb 1 or 2)               | [10,15,20] → 15; [1,100,1,1,1,100,1,1,100,1] → 6                                 |
| 04-house-robber    | `houseRobber(houses: number[]): number`                                                    | [] → 0; [1,2,3,1] → 4; [2,7,9,3,1] → 12; N = 100,000 fast                        |
| 05-unique-paths    | `uniquePaths(grid: number[][]): number` (1 = blocked, moves right/down, mod 1,000,000,007) | 3×3 with centre blocked → 2; start blocked → 0; 100×100 empty → 690285631        |
| 06-knapsack        | `knapsack(weights: number[], values: number[], capacity: number): number`                  | ([1,3,4,5],[1,4,5,7],7) → 9; capacity 0 → 0; 100 items × capacity 10,000 fast    |
| 07-lcs             | `longestCommonSubsequence(a: string, b: string): number`                                   | ('abcde','ace') → 3; ('abc','def') → 0; 2,000 × 2,000 fast                       |
| 08-lis             | `longestIncreasingSubsequence(nums: number[]): number` (strictly increasing)               | [10,9,2,5,3,7,101,18] → 4; all equal → 1; N = 100,000 in O(N log N)              |
| 09-edit-distance   | `editDistance(a: string, b: string): number`                                               | ('horse','ros') → 3; ('intention','execution') → 5; ('', 'abc') → 3              |

Expected values in this table for 02 (n=100), 05 (100×100) and the LCS/knapsack large cases come from the reference solutions; recompute them, don't trust this table.

#### Task 5: sorting

All except 08: `(arr: number[]) => number[]`, ascending, new array, input unchanged, built-in sort guarded.

| File              | Export                                                         | Size tests                                                                                     |
| ----------------- | -------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| 01-bubble-sort    | `bubbleSort`                                                   | N = 2,000 random; already-sorted N = 100,000 fast (early exit when no swaps)                   |
| 02-selection-sort | `selectionSort`                                                | N = 2,000                                                                                      |
| 03-insertion-sort | `insertionSort`                                                | N = 2,000; already-sorted N = 100,000 fast                                                     |
| 04-merge-sort     | `mergeSort`                                                    | N = 200,000 random; stability not tested (numbers)                                             |
| 05-quick-sort     | `quickSort`                                                    | N = 200,000 random, already sorted and all-equal (forces a good pivot and three-way partition) |
| 06-counting-sort  | `countingSort` (integers in [-1,000,000..1,000,000])           | N = 1,000,000 fast; negatives                                                                  |
| 07-heap-sort      | `heapSort`                                                     | N = 200,000                                                                                    |
| 08-kth-smallest   | `kthSmallest(arr: number[], k: number): number` (k is 1-based) | N = 1,000,000, built-in sort guarded                                                           |

Common to all: [], one element, duplicates, negatives, floats.

#### Task 6: searching

| File                  | Signature                                                                                                                  | Key tests                                                                                          |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| 01-linear-search      | `linearSearch(arr: number[], target: number): number` (first index or -1)                                                  |                                                                                                    |
| 02-binary-search      | `binarySearch(sorted: number[], target: number): number` (any index of target or -1)                                       | 1,000,000 lookups on N = 1,000,000 fast (Array.prototype.indexOf guarded)                          |
| 03-search-range       | `searchRange(sorted: number[], target: number): [number, number]`                                                          | [5,7,7,8,8,10],8 → [3,4]; missing → [-1,-1]; all-equal N = 1,000,000 fast (O(log N), not scanning) |
| 04-lower-bound        | `lowerBound(sorted: number[], target: number): number`                                                                     | insert position; past the end → N                                                                  |
| 05-search-rotated     | `searchRotated(arr: number[], target: number): number` (distinct values)                                                   | [4,5,6,7,0,1,2],0 → 4; not rotated; N = 1,000,000 fast                                             |
| 06-int-sqrt           | `intSqrt(n: bigint): bigint` (floor)                                                                                       | 0n, 1n, 8n → 2n, 10n**30n → 10n**15n, (10n**15n + 1n)**2n - 1n → 10n**15n                          |
| 07-shortest-path-grid | `shortestPath(grid: string[]): number` ('.' open, '#' wall, 4 directions, steps from top-left to bottom-right, -1 if none) | 1×1 → 0; blocked → -1; 1000×1000 open fast                                                         |
| 08-count-islands      | `countIslands(grid: string[]): number` ('1' land, '0' water, 4 directions)                                                 | classic cases; 1000×1000 all land → 1 (needs an explicit stack/queue); input unchanged             |

#### Task 7: lodash

| File            | Signature                                                                                                                                                                            | Key tests                                                                                                                                        |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 01-chunk        | `chunk<T>(arr: T[], size: number): T[][]`                                                                                                                                            | last chunk shorter; size ≥ length; size < 1 → []                                                                                                 |
| 02-uniq         | `uniq<T>(arr: T[]): T[]`, `uniqBy<T>(arr: T[], key: (item: T) => unknown): T[]`                                                                                                      | keeps first occurrence and order; NaN deduped; N = 1,000,000 fast                                                                                |
| 03-flatten-deep | `flattenDeep(arr: NestedArray<unknown>): unknown[]`, `flattenDepth(arr: NestedArray<unknown>, depth?: number): unknown[]`                                                            | `.flat`/`flatMap` guarded; depth 1; holes not tested                                                                                             |
| 04-group-by     | `groupBy<T, K extends PropertyKey>(arr: T[], key: (item: T) => K): Record<K, T[]>`                                                                                                   | Object.groupBy guarded; order within groups kept                                                                                                 |
| 05-pick-omit    | `pick<T extends object, K extends keyof T>(obj: T, keys: K[]): Pick<T, K>`, `omit<T extends object, K extends keyof T>(obj: T, keys: K[]): Omit<T, K>`                               | missing keys ignored; input unchanged                                                                                                            |
| 06-get-set      | `get(obj: unknown, path: string \| (string \| number)[], defaultValue?: unknown): unknown`, `set<T extends object>(obj: T, path: string \| (string \| number)[], value: unknown): T` | 'a[0].b.c' paths; default only when result is undefined; set creates arrays for numeric segments, objects otherwise; set mutates and returns obj |
| 07-memoize      | `memoize<A extends unknown[], R>(fn: (...args: A) => R, resolver?: (...args: A) => unknown): ((...args: A) => R) & { cache: Map<unknown, R> }`                                       | default key is the first argument; resolver; `cache` is inspectable and clearable; fn called once per key                                        |
| 08-curry        | `curry(fn: (...args: never[]) => unknown): (...args: unknown[]) => unknown`                                                                                                          | uses fn.length; any grouping of args: f(1)(2)(3), f(1,2)(3), f(1)(2,3); extra args passed through; reusable partials                             |
| 09-is-equal     | `isEqual(a: unknown, b: unknown): boolean`                                                                                                                                           | primitives, NaN equals NaN, +0 vs -0 equal, arrays, plain objects (key order ignored), Date, Map, Set, nested; different types false             |
| 10-clone-deep   | `cloneDeep<T>(value: T): T`                                                                                                                                                          | structuredClone guarded; arrays, objects, Date, Map, Set, nested; circular references preserved; result shares no objects with input             |

### Task 8: Whole-series verification and PR

- [ ] Step 1: `SOLUTIONS_DIR=$SCRATCH/solutions-6 node run-tests.ts -s 6`; expected: all pass.
- [ ] Step 2: `node run-tests.ts -s 6`; expected: every test fails, all _Not answered yet_.
- [ ] Step 3: `npm run typecheck`, `npm run lint` (0 errors), Prettier check on changed files, `node scripts/check-unanswered.ts`, and series 1–5 against their reference solutions still pass (no shared helper changed).
- [ ] Step 4: Commit the spec and this plan with the series; push `series-6`; open the PR to `main` with a summary; wait for CI.

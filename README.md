# Interview practice

Practice questions from the *Senior Frontend / Fullstack Interview Practice Set*, each with unit tests.
Written in **TypeScript**. Node 24 runs the `.ts` files directly (it strips the types), so there is
no build step and the tests need nothing installed: just Node 24+ and the built-in test runner.
Type-checking, linting and formatting need `npm install` (see [Type-checking and linting](#type-checking-and-linting)).

There are six series. Series 1–4 each practise the same concepts with different problems (for example,
*unpaired element* → *missing element* → *duplicate value* → *majority element*, or *skyline blocks* →
*largest rectangle* → *sum of slice minimums* → *trapping rain water*). Each question in series 2-4
names its counterparts in the earlier series.

Series 5 is different: it covers the Codility lesson topics the first four series leave out (primes
and divisors, GCD, Fibonacci-style DP and the caterpillar method), with algorithm questions only (no
`js-from-scratch` or `fullstack`).

Series 6 is a back-to-basics learning path. It is organised by topic instead of difficulty:
recursion, backtracking (permutations and friends), dynamic programming, sorting, searching, and
the helpers lodash provides. Inside each topic the questions are numbered in the order to do them,
from easy to hard, and each one starts with a short **Concept** section explaining the idea.

## Branches

Two branches, and changes only ever flow **one way: `main` → `practice`**.

```
  feature branch ──PR──▶ main ──(automatic sync)──▶ practice
  (started from main)     │                           │
                          │  never ◀──────────────────┘  practice holds your solutions
```

| Branch     | What it holds                                                                 |
| ---------- | ----------------------------------------------------------------------------- |
| `main`     | Unanswered questions, tests and tooling only. Protected: changes go in by pull request, and CI must pass. |
| `practice` | Your solutions. Solve problems here and commit as often as you like. Never merged into `main`. |

**Solving problems:**

```sh
git switch practice
git pull                   # pick up anything synced from main
# ...solve, commit, push
```

**Changing questions, tests or tooling** (anything that should be on `main`): start a branch from
`main`, never from `practice`, and open a pull request into `main`:

```sh
git switch -c my-change origin/main
# ...change, commit, push
gh pr create --base main
```

When the pull request is merged, the *Sync main into practice* workflow merges `main` into
`practice` for you. If that merge conflicts, the workflow fails and leaves `practice` alone; merge it
by hand with `git switch practice && git pull && git merge origin/main`.

**What keeps `practice` out of `main`:**

| Guard | Where | What it stops |
| ----- | ----- | ------------- |
| `no-practice-commits` | CI, required on every PR to `main` | A PR from `practice`, or from any branch started from `practice` (any commit made on `practice` is rejected). |
| `check-unanswered` | CI, required on every PR to `main` | Any filled-in solution, however it got there. |
| Branch protection | GitHub | Direct pushes to `main`, force-pushes and deleting `main`. |
| `pre-push` hook | your machine | Pushing `practice` commits to `main`, before it reaches GitHub. |
| `pre-commit` hook | your machine | Committing answers while on `main`. |

Run `npm run setup` once per clone to turn the hooks on. You can run the checks by hand with
`npm run check:unanswered` and `npm run check:no-practice`.

## Type-checking and linting

```sh
npm install          # once per clone: installs TypeScript, ESLint + Prettier (dev only, the tests need nothing)
npm run typecheck    # tsc: type-check every question, test and script
npm run lint         # check everything
npm run lint:fix     # fix what can be fixed automatically
npm run format       # format with Prettier (Airbnb style: 2 spaces, single quotes, 100 cols)
npx eslint prep-questions/basic/rotate-array.ts   # one file
```

`tsconfig.json` is strict. It also sets `erasableSyntaxOnly`, because Node can only run TypeScript
whose types can simply be deleted: no `enum`, no `namespace` and no constructor parameter
properties (`constructor(private x: number)`). Use a union of string literals or a plain object instead
of an enum, and declare class fields normally. Type-only imports use `import type`. The tests import
each question's types, so if you change a function's signature, `npm run typecheck` tells you which
tests no longer match.

The lint rules live in `eslint.config.ts`. The base is the
[Airbnb style guide](https://github.com/airbnb/javascript) (via `eslint-config-airbnb-extended`),
with `eslint-config-prettier` last so formatting is left to Prettier. On top of that the rules are
tuned per kind of file:

| Files | What's different |
| ----- | ---------------- |
| `prep-questions*/` | Unused **parameters** are allowed (stubs don't use them yet), but unused local variables are not. `getter-return`, `no-useless-constructor` and `class-methods-use-this` are off because stubs are empty; the tests check what your code returns. `no-plusplus`, `no-labels` and `no-continue` are off so loop-style solutions can use `i++`, `break outer` and `continue`. Each file **must** keep a named `export { ... }` (`local/require-named-export`) and must not use `export default`, because the tests load solutions with `const { fn } = await load(...)`. Scaffolding that is part of a question (like series 3's placeholder `_`) is marked `// provided` so the unanswered check allows it. `no-unused-modules` and `prefer-default-export` are off: static analysis can't see those dynamic imports, and each question has one named export by design. |
| `tests*/` | Parameters kept only for arity (like `function (_a, _b)`) must start with `_`. Rules that would ban deliberate fixtures are off: `no-extend-native` (polyfill tests), `prefer-promise-reject-errors`, `no-promise-executor-return`, `no-plusplus`, `max-classes-per-file` and `no-await-in-loop`. `no-use-before-define` allows callbacks that use a variable declared after them. |
| `run-tests.ts`, `scripts/` | CLI scripts: `console`, shebangs, sync `fs` calls, `process.exit`, `continue` and `++` are allowed. |
| everything | Airbnb base + Node + TypeScript rules, file extensions required on relative imports (`.ts`: Node ESM needs them, unlike Airbnb's default), no mutable exports, `===` except `== null`, no `var`, `prefer-const` (warning). `no-restricted-syntax` is off, so `for`, `for...of`, `for...in` and labelled `break`/`continue` are all allowed: loops can exit early, and they avoid creating a callback per element. |

CI type-checks and lints every pull request to `main`, alongside the unanswered check.

## Layout

```
prep-questions/<section>/<question>.ts     # series 1: question, examples, your solution (exported)
prep-questions-2/<section>/<question>.ts   # series 2
prep-questions-3/<section>/<question>.ts   # series 3
prep-questions-4/<section>/<question>.ts   # series 4
prep-questions-5/<section>/<question>.ts   # series 5 (basic, medium, hard only)
prep-questions-6/<topic>/<NN-question>.ts  # series 6 (by topic, numbered in order)
tests/<section>/<question>.test.ts         # series 1 tests
tests-2/<section>/<question>.test.ts       # series 2 tests
tests-3/<section>/<question>.test.ts       # series 3 tests
tests-4/<section>/<question>.test.ts       # series 4 tests
tests-5/<section>/<question>.test.ts       # series 5 tests
tests-6/<topic>/<NN-question>.test.ts      # series 6 tests
run-tests.ts                               # test runner
scripts/check-unanswered.ts                # keeps main free of answers
scripts/check-no-practice-commits.ts       # keeps practice commits out of main
scripts/test-reporter.ts                   # expected vs received output for failing tests
eslint.config.ts                           # lint rules (see Type-checking and linting above)
tsconfig.json                              # TypeScript settings (strict, Node-runnable syntax only)
.prettierrc.json                           # formatting rules
```

| Section           | Series 1                                 | Series 2                               | Series 3                                  | Series 4                                          |
| ----------------- | ---------------------------------------- | -------------------------------------- | ----------------------------------------- | ------------------------------------------------- |
| `basic`           | 1.1–1.5 Codility-style, easy             | 1.1–1.5 easy                           | 1.1–1.5 easy                              | 1.1–1.5 easy                                      |
| `medium`          | 1.6–1.11 Codility-style, medium          | 1.6–1.11 medium                        | 1.6–1.11 medium                           | 1.6–1.11 medium                                   |
| `hard`            | 1.12–1.16 Codility-style, hard           | 1.12–1.16 hard                         | 1.12–1.16 hard                            | 1.12–1.16 hard                                    |
| `js-from-scratch` | debounce, throttle, promiseAll, …        | debouncePromise, timeout, task queue, … | request batcher, circuit breaker, SWR, … | autosave, semaphore, JSON Patch, undo history, … |
| `fullstack`       | sliding-window log limiter, LRU cache    | token bucket, TTL cache                | fixed-window limiter, LFU cache           | sliding-window counter, consistent hashing        |

Series 5 (gap-filling topics):

| Section  | Questions                                                                                     | Topics                                |
| -------- | --------------------------------------------------------------------------------------------- | ------------------------------------- |
| `basic`  | count factors, min rectangle perimeter, count primes, lamps around a circle, ways up the stairs | divisors, sieve, GCD, Fibonacci       |
| `medium` | semiprime ranges, non-divisors, distinct absolute values, count triangles, distinct slices, best dice path | sieve + prefix sums, caterpillar, DP |
| `hard`   | Fibonacci frog, blocks with peaks, flags on peaks, common prime divisors, min abs sum with signs | BFS, divisors, √N bounds, GCD, knapsack DP |

Series 6 (fundamentals, by topic; work through each folder in number order):

| Topic          | Questions |
| -------------- | --------- |
| `recursion`    | 01 sum to n, 02 factorial, 03 reverse a string, 04 is palindrome, 05 fast power, 06 max depth, 07 nested sum, 08 tower of Hanoi |
| `backtracking` | 01 subsets, 02 permutations, 03 unique permutations, 04 combinations, 05 combination sum, 06 generate parentheses, 07 word search, 08 n-queens, 09 next permutation |
| `dp`           | 01 Fibonacci with memo, 02 Fibonacci bottom-up, 03 min-cost stairs, 04 house robber, 05 unique paths, 06 0/1 knapsack, 07 longest common subsequence, 08 longest increasing subsequence, 09 edit distance |
| `sorting`      | 01 bubble, 02 selection, 03 insertion, 04 merge, 05 quick, 06 counting, 07 heap, 08 k-th smallest (quickselect) |
| `searching`    | 01 linear, 02 binary, 03 first and last position, 04 lower bound, 05 rotated array, 06 integer square root, 07 shortest path in a grid (BFS), 08 count islands (DFS) |
| `lodash`       | 01 chunk, 02 uniq / uniqBy, 03 flattenDeep, 04 groupBy, 05 pick / omit, 06 get / set, 07 memoize, 08 curry, 09 isEqual, 10 cloneDeep |

Some series 6 questions ask you to write something JavaScript already has (sorting, `flat`,
`structuredClone`, `Object.groupBy`). Their tests switch that built-in off while your code runs, so
calling it fails with "... is not allowed in this question".

## Running tests

Series 1 is the default. Add `--series N` / `-s N` for series 2, 3, 4, 5 or 6.

```sh
node run-tests.ts                          # every series 1 test
node run-tests.ts medium                   # one section
node run-tests.ts basic rotate-array       # one question (".ts" optional)
node run-tests.ts medium passing-cars max-subarray-sum   # several questions in a section
node run-tests.ts --list                   # list sections and questions

node run-tests.ts -s 2                     # every series 2 test
node run-tests.ts -s 2 hard coin-ways      # one series 2 question
node run-tests.ts -s 2 --list              # list series 2

node run-tests.ts -s 3 medium car-pooling  # one series 3 question
node run-tests.ts -s 3                     # every series 3 test

node run-tests.ts -s 4 hard word-ladder    # one series 4 question
node run-tests.ts -s 4                     # every series 4 test
node run-tests.ts -s 5 hard fibonacci-frog # one series 5 question
node run-tests.ts -s 6 dp                  # one series 6 topic
node run-tests.ts -s 6 dp 04-house-robber  # one series 6 question

node run-tests.ts --help                   # usage
```

The same through npm (note the `--`):

```sh
npm test                                   # series 1, everything
npm test -- basic rotate-array             # series 1, one question
npm run test:2 -- hard coin-ways           # series 2, one question
npm run test:3 -- hard open-the-lock       # series 3, one question
npm run test:4 -- medium min-window        # series 4, one question
npm run test:5 -- basic count-primes       # series 5, one question
npm run test:6 -- sorting 04-merge-sort    # series 6, one question
npm run test:list                          # list series 1
npm run test:2:list                        # list series 2
npm run test:3:list                        # list series 3
npm run test:4:list                        # list series 4
npm run test:5:list                        # list series 5
npm run test:6:list                        # list series 6
```

Any test that runs longer than 10 seconds fails instead of hanging. On `main` every test fails,
because the questions are unanswered.

### Reading the output

Results are grouped by question. Each failing test shows what was expected next to what your
solution returned, and the same failures are listed again, one line each, at the end of the run:

```
✖ basic › rotate-array (series 1)
  ✖ [1, 2, 3, 4, 5], 2 -> [4, 5, 1, 2, 3]  tests/basic/rotate-array.test.ts:7
      Expected: [ 4, 5, 1, 2, 3 ]
      Received: [ 3, 4, 5, 1, 2 ]
      first difference at index [0]: expected 4, received 3

Failing tests (1)
  basic › rotate-array
    ✖ [1, 2, 3, 4, 5], 2 -> [4, 5, 1, 2, 3]
      → expected [ 4, 5, 1, 2, 3 ], received [ 3, 4, 5, 1, 2 ]
```

If your code throws, you get the error and the line in your file that threw. If a file won't load
(for example, an unfinished function), you get the syntax error and its line. Add `--spec` to use
Node's built-in output instead: `node run-tests.ts --spec basic`. A question you haven't answered
yet shows as *Not answered yet*: the stub still throws `Not implemented`.

### Testing a different solutions folder

Set `SOLUTIONS_DIR` to run the tests against another folder with the same `<section>/<question>.ts`
layout (plain `.js` files work too):

```sh
SOLUTIONS_DIR=./my-other-attempt node run-tests.ts hard
```

## Workflow

1. On the `practice` branch, open a question file, read the prompt and examples, and set a timer
   (30 min Easy, 45 Medium, 60 Hard).
2. Write your solution in the stub function, replacing the `throw new Error('Not implemented');` line.
   The parameter and return types are part of the question; keep the `export { ... }` line at the bottom.
3. Run that question's tests: `node run-tests.ts [-s 2|3|4|5|6] <section> <question>`. Run
   `npm run typecheck` too: the types are part of the practice.
4. Score yourself 1–4 and redo anything scored 1–2 a week later.

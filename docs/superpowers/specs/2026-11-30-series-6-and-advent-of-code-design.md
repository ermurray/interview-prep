# Series 6 (fundamentals) and Advent of Code katas: design

Date: 2026-11-30. Status: awaiting approval.

## Why

The repo owner wants two things:

1. **Go back to the basics and rebuild.** Recursion, dynamic programming and permutations feel shaky,
   and so do JS fundamentals (the kind of helpers lodash provides) and classic algorithm theory
   (sorting, searching). Series 6 is a learning path that starts very easy and ends difficult.
2. **Return to Advent of Code for fun.** They enjoyed it in the past. Every day of every year, built
   as katas: small tests to build against first, then their own real puzzle input when ready.

Two separate projects, built in that order: series 6 first, then Advent of Code.

## Goals

- Series 6: about 50 questions in 6 topic folders, each ordered easy → hard, so working through a
  folder top to bottom rebuilds that topic from scratch.
- Advent of Code: one kata per puzzle for 2015–2025 (25 days a year, 12 in 2025: about 262), sorted
  into `basic/`, `medium/`, `hard/`, each file named by the puzzle date.
- Everything fits the existing repo: TypeScript run directly by Node 24, the same runner, reporter,
  load helper, lint and type rules, stubs that throw `Not implemented`, `main` holds only unanswered
  stubs, and `practice` holds solutions.

## Non-goals

- No changes to series 1–5.
- No hints or solution code in the stubs (explaining the concept in prose is fine; see series 6).
- `run-aoc.ts` never submits answers. Submissions happen only while building, as described under
  "Getting each puzzle right".

## Anti-goals (would make this a failure even if it works)

- **Copying Advent of Code puzzle text or inputs into the repo.** The creator asks people not to
  republish either, and the repo is on GitHub. Every kata is a summary in our own words with our own
  example inputs, plus a link to the real puzzle. Real inputs never get committed.
- A kata that doesn't match the real puzzle, so a correct kata solution gives a wrong answer on the
  site. Taking the fun out by burying it in boilerplate.
- Series 6 tests that can be passed by calling the built-in (for example `Array.prototype.sort` in a
  sorting question, or `structuredClone` in deep-clone).

## Approaches considered

**Series 6 layout.** Three options were discussed:

- A. By difficulty (`basic/medium/hard/js-from-scratch`), like series 1–5. Familiar, but each topic
  is scattered across folders, which works against rebuilding one topic at a time.
- **B. By topic, numbered easy → hard (chosen).** The folder is the topic and the number is the
  learning order. The runner is already directory-driven, so this needs no runner changes.
- C. Difficulty, then topic inside. Deeper paths and runner changes for no real gain.

**Advent of Code: what each kata runs against.** Three options were discussed:

- A. Tests only. Self-contained, but loses the real-input moment.
- **B. Tests first, then the owner's real input (chosen).** Tests check the logic on small examples;
  the real input checks speed and gives the answer to submit for the star.
- C. Real input only. No feedback on where the code is wrong.

## Series 6: fundamentals

Folders `prep-questions-6/<topic>/NN-name.ts` and `tests-6/<topic>/NN-name.test.ts`, run with
`node run-tests.ts -s 6 dp 04-house-robber` (or `npm run test:6 -- ...`).

Each question file has the usual header (title, difficulty, suggested time, the problem, examples,
constraints, target complexity) plus a short **Concept** section in prose: what the technique is, the
invariant or recurrence to look for, and its time/space cost. Prose only: no code, no pseudocode for
the answer. Where a question builds on an earlier one, the header says so ("Builds on: dp/01").

Proposed list (the builder may adjust names and swap a question for a better teaching one, keeping
the topic and the easy → hard order):

| Topic          | Questions                                                                                                                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `recursion`    | 01 sum to n, 02 factorial, 03 reverse a string, 04 is palindrome, 05 fast power, 06 flatten nested array, 07 sum of a nested object, 08 tower of Hanoi (return the moves)                                                                   |
| `backtracking` | 01 subsets, 02 permutations, 03 permutations with duplicates, 04 combinations (n choose k), 05 combination sum, 06 generate balanced parentheses, 07 word search, 08 n-queens, 09 next permutation (iterative)                              |
| `dp`           | 01 fibonacci with memo, 02 fibonacci bottom-up, 03 min-cost stairs, 04 house robber, 05 unique grid paths, 06 0/1 knapsack, 07 longest common subsequence, 08 longest increasing subsequence, 09 edit distance                              |
| `sorting`      | 01 bubble, 02 selection, 03 insertion, 04 merge sort, 05 quick sort, 06 counting sort, 07 heap sort, 08 k-th smallest (quickselect)                                                                                                         |
| `searching`    | 01 linear search, 02 binary search, 03 first and last position, 04 insert position (lower bound), 05 search a rotated array, 06 integer square root (binary search on the answer), 07 shortest path in a grid (BFS), 08 count islands (DFS) |
| `lodash`       | 01 chunk, 02 uniq / uniqBy, 03 flattenDeep, 04 groupBy, 05 pick / omit, 06 get / set by path, 07 memoize, 08 curry, 09 isEqual (deep), 10 cloneDeep                                                                                         |

About 52 questions. Difficulty labels inside each topic go Easy → Medium → Hard.

**Tests:** the same style as series 1–5 (examples, edge cases, a large input with a speed check where
complexity is the point). Sorting tests replace `Array.prototype.sort`, `toSorted` and typed-array
`sort` with a function that throws while the solution runs, so calling the built-in fails with a
clear message. The same idea applies to `structuredClone` in cloneDeep and `Array.prototype.flat` in
flattenDeep. Questions that must not mutate their input have a test for that.

## Advent of Code katas

### Layout

```
prep-questions-aoc/<basic|medium|hard>/YYYY-12-DD.ts   # kata stub: summary, examples, part1, part2
tests-aoc/<basic|medium|hard>/YYYY-12-DD.test.ts       # tests on our own small examples
tests-aoc/helpers/load.ts
aoc-inputs/YYYY-12-DD.txt, answers.json                # the owner's inputs and accepted answers: git-ignored
run-aoc.ts                                             # runs a kata on the real input
```

Using `prep-questions-aoc` / `tests-aoc` means the existing runner, lint globs (`prep-questions*/`,
`tests*/`) and tsconfig pick them up unchanged: `node run-tests.ts -s aoc hard 2019-12-18`.

### Each kata file

- Header: `// Advent of Code 2019 · Day 18: <puzzle title>`, the link
  `https://adventofcode.com/2019/day/18`, a difficulty label and suggested time.
- **Part 1** and **Part 2**: what to compute, summarised in our own words, with the input format
  described precisely (line layout, separators, edge cases such as leading spaces) and one or two of
  our own small examples with answers. Never the puzzle's story text, never its examples verbatim,
  never real input.
- Two exports: `part1(input: string): number | string` and `part2(input: string): number | string`.
  The return type per kata is whatever the puzzle's answer is (some answers are strings). Input is the
  raw text, as the site serves it, with the trailing newline removed (`trimEnd()`), so parsing is part
  of the kata. Day 25 has no second puzzle, so day 25 katas export only `part1`.
- Stubs throw `Not implemented` like every other question.

### Tests

Small inputs we write ourselves, for both parts: the examples from the summary plus edge cases. They
run fast and never need the real input. Expected values come from the private reference solutions (see below).

### Running on the real input

The owner saves their input from the site to `aoc-inputs/YYYY-12-DD.txt` (git-ignored, so it never
reaches GitHub). `node run-aoc.ts 2019-12-18` finds the kata in whichever section it is in, reads the
input, runs both parts and prints each answer, how long it took, and whether it matches the
accepted answer in `aoc-inputs/answers.json`. `--part 1` runs one part. If the
input file is missing, it prints where to save it and the URL to get it from. `npm run aoc -- <date>`
is the npm form.

### Sorting into basic / medium / hard

By how long the fastest solvers took, using each year's public daily leaderboards (2015–2024): the
time for the 100th person to get both stars. Within each year, sort the days by that time; the
fastest third goes to `basic`, the middle third to `medium`, the slowest third to `hard`. Ranking
within a year avoids skew between years (2015's leaderboard filled slowly because the event was new).
2025 has no global leaderboard, so its 12 days are split 4 / 4 / 4 by day number. Leaderboard pages
are fetched slowly (one every few seconds) with a generic user agent, once, and the resulting table
(date, title, section, time) is committed as `prep-questions-aoc/INDEX.md` so the owner can browse
by year.

### Getting each puzzle right (owner's decision)

Part 2 of a puzzle is only shown to someone logged in who has solved part 1. **The owner chose:** the
builder uses the owner's logged-in Chrome (Claude in Chrome) to work through every puzzle on the
owner's account:

1. Open the puzzle page. If the owner already solved it, read part 2 and the accepted answers shown
   on the page; nothing is submitted.
2. Otherwise write a private reference solution, check it against the puzzle's own examples, run it
   on the owner's input, and submit the part 1 answer. Then read part 2 and do the same for it.
3. Write the kata summary from the real page (own words), and the tests from the reference solution.

Rules for this:

- **No solutions in the repo, on any branch.** Reference solutions live in a private folder outside
  the repo (`~/aoc-reference/`, never committed anywhere).
- Submissions are throttled (at most one every few seconds, waiting out any timeout the site gives)
  and only made when the reference solution passes the puzzle's own examples, so wrong guesses are
  rare.
- The owner's inputs and accepted answers are saved to the git-ignored `aoc-inputs/` folder
  (`YYYY-12-DD.txt`, plus `answers.json`). `run-aoc.ts` then marks each answer correct or wrong
  against the accepted one, so the owner gets that check locally even though the star is already
  on the site.
- Consequence the owner accepted: every star will already be on their account before they solve the
  katas themselves.

### Puzzles small examples can't fully test (builder's call)

- **Answers that depend on the owner's input** (reverse-engineering a program: 2016 d23/d25, 2017
  d23 p2, 2018 d19/d21, 2021 d24, the cube shape in 2022 d22 p2): the tests cover what an example can
  check (for example, the interpreter itself); the header says the real input is the only full check.
- **ASCII-art answers** (2016 d8, 2018 d10, 2019 d8/d11, 2021 d13, 2022 d10): that part returns the
  drawn grid as a string (`#` and `.` lines) and the owner reads the letters off it. Tests compare
  the grid.
- **Interactive** (2019 d25): the kata is the text-adventure driver on top of Intcode; tests cover
  the I/O plumbing, and the real input is played through `run-aoc.ts`.

### Puzzles that build on earlier days (builder's call)

Intcode (2019), knot hash (2017 d10 -> d14), assembunny (2016 d12/23/25) and elfcode (2018 d16/19/21).
A kata may import named exports from the earlier day's file
(`import { runIntcode } from '../medium/2019-12-05.ts'`), and its header says
`Builds on: 2019-12-05`. The earlier kata exports the shared function as a stub in addition to
`part1`/`part2`, so `check-unanswered` and the named-export lint rule need no changes. The owner
writes the shared piece once and extends it, as in the real event.

### Keeping `main` clean

`check-unanswered` currently matches `prep-questions(-\d+)?`; it widens to also match
`prep-questions-aoc`. Everything else (CI, hooks, sync to `practice`) works unchanged.

## Delivery

- **PR 1: series 6** (all ~52 questions, tests, README section, `test:6` scripts).
- **PR 2: Advent of Code tooling + 2015** (`run-aoc.ts`, `aoc-inputs/` in `.gitignore`, the
  `check-unanswered` change, `INDEX.md`, README section, `test:aoc` and `aoc` scripts, then 2015's
  25 katas).
- **PRs 3–12: one year each**, 2016 through 2025.

Each PR is checked the same way as earlier series before it is opened: reference solutions pass
every test; every stub fails every test (except structural ones); `npm run typecheck`, `npm run
lint`, Prettier and `check-unanswered` are clean. After each merge the sync workflow brings it into
`practice` and the local practice folder is pulled.

## Left to the builder

- Exact question wording, examples and test cases.
- Swapping a series 6 question for a better teaching one within the same topic.
- `run-aoc.ts` output format.
- How the built-in guards in series 6 tests are written.

## Open questions

None.

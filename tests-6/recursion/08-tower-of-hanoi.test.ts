import test from 'node:test';
import assert from 'node:assert/strict';
import load from '../helpers/load.ts';

const { hanoi } = await load<
  typeof import('../../prep-questions-6/recursion/08-tower-of-hanoi.ts')
>('recursion', '08-tower-of-hanoi');

// Replays the moves and checks every one is legal; returns the pegs at the end.
const replay = (n: number, moves: [string, string][]): Record<string, number[]> => {
  const pegs: Record<string, number[]> = { A: [], B: [], C: [] };
  for (let d = n; d >= 1; d--) pegs.A.push(d);
  moves.forEach(([from, to], i) => {
    assert.ok(from in pegs && to in pegs, `move ${i}: unknown peg in [${from}, ${to}]`);
    const disk = pegs[from].pop();
    assert.ok(disk !== undefined, `move ${i}: peg ${from} is empty`);
    const top = pegs[to].at(-1);
    assert.ok(top === undefined || top > disk, `move ${i}: disk ${disk} onto smaller disk ${top}`);
    pegs[to].push(disk);
  });
  return pegs;
};

test("example: 1 disk -> [['A', 'C']]", () => assert.deepEqual(hanoi(1), [['A', 'C']]));
test('0 disks -> no moves', () => assert.deepEqual(hanoi(0), []));
test('2 disks -> exact moves', () =>
  assert.deepEqual(hanoi(2), [
    ['A', 'B'],
    ['A', 'C'],
    ['B', 'C'],
  ]));
test('3 disks -> exact 7 moves', () =>
  assert.deepEqual(hanoi(3), [
    ['A', 'C'],
    ['A', 'B'],
    ['C', 'B'],
    ['A', 'C'],
    ['B', 'A'],
    ['B', 'C'],
    ['A', 'C'],
  ]));
test('10 disks: 1,023 legal moves ending with every disk on C', () => {
  const moves = hanoi(10);
  assert.equal(moves.length, 1023);
  const pegs = replay(10, moves);
  assert.deepEqual(pegs.C, [10, 9, 8, 7, 6, 5, 4, 3, 2, 1]);
});
test('16 disks: 65,535 moves', () => assert.equal(hanoi(16).length, 65535));

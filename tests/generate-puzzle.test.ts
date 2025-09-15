import { describe, expect, test } from 'vitest';
import { generatePuzzle, SudokuString } from '../src';

describe('generatePuzzle()', () => {
  test('default', () => {
    const puzzle: SudokuString = generatePuzzle();

    expect(puzzle.includes('.')).toBe(true); // Has dots
    expect(puzzle.split('').filter((c) => c === '.').length).toBe(30); // Has 30 holes
    expect(puzzle.length).toBe(81);
  });
});

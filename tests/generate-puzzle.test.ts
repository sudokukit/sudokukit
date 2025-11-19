import { describe, expect, test } from 'vitest';
import { generatePuzzle, numberOfHoles, SudokuString } from '../src';

describe('generatePuzzle()', () => {
  test('default - no parameters', () => {
    const puzzle: SudokuString = generatePuzzle();

    expect(puzzle.includes('.')).toBe(true);
    expect(numberOfHoles(puzzle)).toBe(30);
    expect(puzzle.length).toBe(81);
  });

  test('string based difficulty', () => {
    const puzzle: SudokuString = generatePuzzle('easy');

    expect(puzzle.includes('.')).toBe(true);
    expect(numberOfHoles(puzzle)).toBe(30);
    expect(puzzle.length).toBe(81);
  });
});

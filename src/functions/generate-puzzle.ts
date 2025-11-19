import { Difficulty } from '../constants';
import { convertFromGrid } from '../converters';
import { PuzzleOptions } from '../interfaces';
import { DifficultyType, Grid, SudokuString } from '../types';
import { digHoles } from './dig-holes';
import { newGrid } from './new-grid';
import { solveEmpty } from './solve-empty';

export function generatePuzzle(): SudokuString;
export function generatePuzzle(difficulty: DifficultyType): SudokuString;
export function generatePuzzle(options: PuzzleOptions): SudokuString;
export function generatePuzzle(configuration: DifficultyType | PuzzleOptions = Difficulty.Medium): SudokuString {
  const grid: Grid = newGrid();
  solveEmpty(grid);
  const solution: string = convertFromGrid(grid);

  let holes: number, minBound: number;

  if (typeof configuration === 'string') {
    holes = 30;
    minBound = 3;
  } else {
    holes = configuration?.holes ?? 30;
    minBound = configuration?.minBound ?? 3;
  }

  return digHoles(solution, holes, minBound);
}

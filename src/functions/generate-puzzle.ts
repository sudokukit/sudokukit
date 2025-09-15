import { convertFromGrid } from '../converters';
import { PuzzleOptions } from '../interfaces';
import { Grid, SudokuString } from '../types';
import { digHoles } from './dig-holes';
import { newGrid } from './new-grid';
import { solveEmpty } from './solve-empty';

export function generatePuzzle(options: PuzzleOptions = {}): SudokuString {
  const grid: Grid = newGrid();
  solveEmpty(grid);
  const solution: string = convertFromGrid(grid);

  const holes: number = options.holes ?? 30;
  const bound: number = options.bound ?? 3;

  return digHoles(solution, holes, bound);
}

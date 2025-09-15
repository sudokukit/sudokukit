import { convertFromGrid, convertToGrid } from '../converters';
import { newGrid, solve, solveEmpty } from '../functions';
import { Grid, SudokuString } from '../types';

export const SudokuKit = {
  generateSolution(): SudokuString {
    const grid: Grid = newGrid();
    solveEmpty(grid);

    return convertFromGrid(grid);
  },

  solve(sudoku: SudokuString): SudokuString {
    const grid: Grid = convertToGrid(sudoku);

    solve(grid);

    return convertFromGrid(grid);
  },
};

import { SudokuString } from '../types';

export function numberOfHoles(sudoku: SudokuString): number {
  return sudoku.match(/\./g)?.length ?? 0;
}

// src/utils/matrix.ts

export function createMatrix(rows: number, cols: number): number[][] {
    return Array.from({ length: rows }, () => Array(cols).fill(0));
}

export function updateCell(matrix: number[][], row: number, col: number, value: number): void {
    if (row >= 0 && row < matrix.length && col >= 0 && col < matrix[0].length) {
        matrix[row][col] = value;
    }
}

export function backtrack(matrix: number[][], str1: string, str2: string): string {
    let lcs = '';
    let i = matrix.length - 1;
    let j = matrix[0].length - 1;

    while (i > 0 && j > 0) {
        if (matrix[i][j] === matrix[i - 1][j]) {
            i--;
        } else if (matrix[i][j] === matrix[i][j - 1]) {
            j--;
        } else {
            lcs = str1[i - 1] + lcs;
            i--;
            j--;
        }
    }

    return lcs;
}
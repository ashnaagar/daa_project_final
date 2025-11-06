// src/types/index.ts

export interface LCSInput {
    stringA: string;
    stringB: string;
}

export interface DPMatrixCell {
    value: number;
    isMatch: boolean;
    isHighlighted: boolean;
}

export interface VisualizationSettings {
    traceMode: boolean;
    challengeMode: boolean;
    theme: 'light' | 'dark';
}

export interface AlgorithmStep {
    matrix: DPMatrixCell[][];
    currentIndexA: number;
    currentIndexB: number;
    action: 'match' | 'mismatch' | 'backtrack';
}
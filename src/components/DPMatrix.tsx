import React, { useEffect, useMemo, useRef, useState } from "react";

interface DPMatrixProps {
  matrix?: number[][];
  matchingCells?: boolean[][];
  mismatchingCells?: boolean[][];
  tracebackPath?: [number, number][];
  traceMode?: boolean;
  str1?: string;
  str2?: string;
  playKey?: number;
  asTable?: boolean;
}

type CellDir = 'match' | 'top' | 'left' | 'none';

// Helper: determine direction/category for dp[i][j] using neighbors
function getCellDir(matrix: number[][], i: number, j: number): CellDir {
  if (!matrix || i === 0 || j === 0) return 'none';
  const cur = matrix[i]?.[j] ?? 0;
  const up = matrix[i - 1]?.[j] ?? 0;
  const left = matrix[i]?.[j - 1] ?? 0;
  const diag = matrix[i - 1]?.[j - 1] ?? 0;

  if (cur === diag + 1 && cur > up && cur > left) return 'match';
  if (cur === up && cur >= left) return 'top';
  if (cur === left && cur >= up) return 'left';
  return 'none';
}

// Helper: map category to arrow
function getCellArrow(dir: CellDir): string {
  switch (dir) {
    case 'match': return '↖';
    case 'top': return '↑';
    case 'left': return '←';
    default: return '';
  }
}
// Generic tooltip when trace mode is off
function getBasicTooltip(dir: CellDir, isTraceback: boolean): string {
  if (isTraceback) return 'Backtracking path: part of the chosen LCS (orange glow)';
  if (dir === 'match') return 'Match (soft green): arrow ↖ from diagonal';
  if (dir === 'top') return 'Mismatch (blue): value taken from top ↑';
  if (dir === 'left') return 'Mismatch (purple): value taken from left ←';
  return 'Base cell: no direction';
}

// Detailed tooltip for Trace Mode
function getTraceTooltip(matrix: number[][], i: number, j: number, dir: CellDir, a?: string, b?: string): string {
  const ai = i > 0 ? a?.[i - 1] ?? '' : '';
  const bj = j > 0 ? b?.[j - 1] ?? '' : '';
  const cur = matrix[i]?.[j] ?? 0;
  const up = matrix[i - 1]?.[j] ?? 0;
  const left = matrix[i]?.[j - 1] ?? 0;
  const diag = matrix[i - 1]?.[j - 1] ?? 0;

  if (i === 0 || j === 0) return `Base cell (i=${i}, j=${j}). No characters. Value=${cur}`;

  if (dir === 'match') {
    return `Compare ${ai} vs ${bj}: match. Rule: dp[i][j] = dp[i-1][j-1] + 1 = ${diag}+1 -> ${cur}. Source: (${i-1},${j-1}).`;
  }
  if (dir === 'top') {
    return `Compare ${ai} vs ${bj}: mismatch. Rule: max(top,left) = max(${up}, ${left}) -> took TOP ↑ = ${cur}. Source: (${i-1},${j}).`;
  }
  if (dir === 'left') {
    return `Compare ${ai} vs ${bj}: mismatch. Rule: max(top,left) = max(${up}, ${left}) -> took LEFT ← = ${cur}. Source: (${i},${j-1}).`;
  }
  return `Compare ${ai} vs ${bj}: tie/base. Value=${cur}.`;
}

const DPMatrix: React.FC<DPMatrixProps> = ({
  matrix = [],
  tracebackPath = [],
  traceMode = false,
  str1 = '',
  str2 = '',
  playKey = 0,
  asTable = false,
}) => {
  const prevMatrixRef = useRef<number[][]>([]);

  // Compute a set for quick traceback lookup
  const tracebackSet = useMemo(() => {
    const s = new Set<string>();
    for (const [x, y] of tracebackPath) s.add(`${x},${y}`);
    return s;
  }, [tracebackPath]);

  // Track which cells changed value to trigger animation
  const changedMap = useMemo(() => {
    const prev = prevMatrixRef.current;
    const map: Record<string, boolean> = {};
    for (let i = 0; i < matrix.length; i++) {
      for (let j = 0; j < (matrix[i]?.length ?? 0); j++) {
        const baseChanged = (prev[i]?.[j] ?? undefined) !== matrix[i][j];
        const forced = playKey > 0 && i > 0 && j > 0; // animate interior on demand
        const changed = baseChanged || forced;
        if (changed) map[`${i},${j}`] = true;
      }
    }
    return map;
  }, [matrix, playKey]);

  // After render, store current matrix as previous
  useEffect(() => {
    prevMatrixRef.current = matrix.map(row => row.slice());
  }, [matrix]);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [cellSize, setCellSize] = useState<number>(56);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || matrix.length === 0) return;
    const resize = () => {
      const cols = matrix[0]?.length ?? 0;
      const totalPad = 8 * (cols + 1); // gaps and header
      const w = el.clientWidth - totalPad - 48; // minus row header col
      if (cols > 0) {
        const size = Math.floor(w / cols);
        setCellSize(Math.max(40, Math.min(64, size)));
      }
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    return () => ro.disconnect();
  }, [matrix]);

  // Render as semantic table (headers + body) when requested, otherwise as grid of divs
  if (asTable) {
    return (
      <div ref={containerRef} style={{ ['--cell' as any]: `${cellSize}px`, width: '100%' }}>
        <style>{`
          .dp-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
          .dp-table thead th { text-align: center; font-weight: 700; opacity: 0.9; height: 28px; }
          .dp-table th, .dp-table td { width: var(--cell); height: var(--cell); border: 1px solid rgba(120,130,170,0.35); padding: 0; }
          .dp-td { position: relative; background: rgba(255,255,255,0.04); overflow: hidden; }
          .dp-anim { animation: dpPulse 360ms ease-out both; }
          @keyframes dpPulse { 0% { opacity: 0.0; transform: scale(0.92); } 100% { opacity: 1; transform: scale(1); } }
          .dp-cell-inner { position: relative; display: grid; place-items: center; width: 100%; height: 100%; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
          .dp-arrow { position: absolute; top: 4px; left: 6px; font-size: 12px; opacity: 0.9; color: #cbd3ff; pointer-events: none; }
          .dp-match { background-color: rgba(46,204,113,0.18); color: #d2ffe6; border: 1px solid rgba(46,204,113,0.55); }
          .dp-mismatch-top, .dp-mismatch-left { background-color: rgba(231,76,60,0.18); color: #ffd6d1; border: 1px solid rgba(231,76,60,0.6); }
          .dp-inprogress { background-color: rgba(155,89,182,0.22) !important; color: #f1ddff !important; border-color: rgba(155,89,182,0.55) !important; }
          .dp-onpath { background-color: rgba(255, 213, 79, 0.22) !important; color: #fff7c2 !important; border-color: rgba(255, 213, 79, 0.6) !important; box-shadow: inset 0 0 0 2px rgba(255, 213, 79, 0.75); }
          .dp-onpath .dp-arrow { color: #2d8cff; }
          .hdr { opacity: 0.85; font-weight: 600; text-align: center; }
        `}</style>

        <table className="dp-table" role="grid" aria-label="DP Matrix Table">
          <thead>
            <tr>
              <th className="hdr">–</th>
              {matrix[0]?.map((_, j) => (
                <th key={`h-${j}`} className="hdr">{j === 0 ? '–' : str2?.[j-1] ?? ''}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {matrix.map((row, i) => (
              <tr key={`r-${i}`}>
                <th className="hdr">{i === 0 ? '–' : str1?.[i-1] ?? ''}</th>
                {row.map((cell, j) => {
                  const dir = getCellDir(matrix, i, j);
                  const arrow = getCellArrow(dir);
                  const isTraceback = tracebackSet.has(`${i},${j}`);
                  const changed = !!changedMap[`${i},${j}`];
                  const tooltip = traceMode
                    ? getTraceTooltip(matrix, i, j, dir, str1, str2)
                    : getBasicTooltip(dir, isTraceback);
                  const stateClass =
                    dir === 'match' ? 'dp-match' :
                    dir === 'top' ? 'dp-mismatch-top' :
                    dir === 'left' ? 'dp-mismatch-left' : '';
                  const backtrackClass = isTraceback ? 'dp-onpath' : '';
                  const animClass = changed ? 'dp-anim dp-inprogress' : '';
                  const delay = (i > 0 && j > 0) ? (i * (row.length) + j) * 40 : 0;
                  return (
                    <td key={`c-${i}-${j}`} className={`dp-td ${stateClass} ${backtrackClass} ${animClass}`} title={tooltip} aria-label={tooltip} style={animClass ? { animationDelay: `${delay}ms` } : undefined}>
                      <div className="dp-cell-inner">
                        {arrow && <span className="dp-arrow">{arrow}</span>}
                        {cell}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div ref={containerRef} className="dp-grid" role="grid" aria-label="DP Matrix" style={{ ['--cell' as any]: `${cellSize}px` }}>
      <style>{`
        /* Ensure rows render as grids with equal-size cells */
        .dp-grid { display: grid; gap: 8px; position: relative; overflow: hidden; width: 100%; }
        .dp-row { display: grid; gap: 8px; }
        /* Animate on update */
        @keyframes dpPulse { 0% { opacity: 0.2; transform: scale(0.9); } 100% { opacity: 1; transform: scale(1); } }
        .dp-anim { animation: dpPulse 260ms ease-out both; }
        /* Backtrack glow handled by existing .dp-backtrack if present in global CSS */
        /* Arrow styling */
        .dp-cell-inner { position: relative; display: grid; place-items: center; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; }
        .dp-arrow { position: absolute; top: 4px; left: 6px; font-size: 12px; opacity: 0.8; }

        /* Size & look */
        .dp-cell { width: var(--cell); height: var(--cell); font-size: 14px; }
        .dp-header { display: grid; gap: 8px; align-items: center; }
        .dp-hcell { width: var(--cell); height: 24px; display: grid; place-items: center; opacity: 0.85; font-weight: 600; }
        .dp-vcell { width: var(--cell); height: var(--cell); display: grid; place-items: center; opacity: 0.85; font-weight: 600; }

        /* Color overrides for clarity */
        .dp-match { background-color: rgba(46,204,113,0.18); color: #d2ffe6; border: 1px solid rgba(46,204,113,0.55); }
        .dp-mismatch-top, .dp-mismatch-left { background-color: rgba(231,76,60,0.18); color: #ffd6d1; border: 1px solid rgba(231,76,60,0.6); }
        .dp-inprogress { background-color: rgba(155,89,182,0.22) !important; color: #f1ddff !important; border-color: rgba(155,89,182,0.55) !important; }
        /* Backtrack emphasis */
        .dp-onpath-match { box-shadow: 0 0 14px 4px rgba(46,204,113,0.28), inset 0 0 6px rgba(46,204,113,0.18); }
        .dp-onpath-mismatch { box-shadow: 0 0 14px 4px rgba(231,76,60,0.28), inset 0 0 6px rgba(231,76,60,0.18); }
      `}</style>

      {/* Column headers (str2) */}
      {matrix.length > 0 && (
        <div className="dp-header" style={{ gridTemplateColumns: `var(--cell) repeat(${matrix[0].length}, var(--cell))` }}>
          <div className="dp-hcell" />
          {Array.from({ length: matrix[0].length }).map((_, j) => (
            <div key={`hc-${j}`} className="dp-hcell">{j === 0 ? '' : str2?.[j-1] ?? ''}</div>
          ))}
        </div>
      )}

      {matrix.map((row, i) => (
        <div
          key={i}
          className="dp-row"
          style={{ gridTemplateColumns: `var(--cell) repeat(${row.length}, var(--cell))` }}
        >
          {/* Row header (str1) */}
          <div className="dp-vcell">{i === 0 ? '' : str1?.[i-1] ?? ''}</div>

          {row.map((cell, j) => {
            const dir = getCellDir(matrix, i, j);
            const arrow = getCellArrow(dir);
            const isTraceback = tracebackSet.has(`${i},${j}`);
            const changed = !!changedMap[`${i},${j}`];
            const tooltip = traceMode
              ? getTraceTooltip(matrix, i, j, dir, str1, str2)
              : getBasicTooltip(dir, isTraceback);

            const stateClass =
              dir === 'match' ? 'dp-match' :
              dir === 'top' ? 'dp-mismatch-top' :
              dir === 'left' ? 'dp-mismatch-left' : '';
            const backtrackClass = isTraceback
              ? (dir === 'match' ? 'dp-onpath-match' : 'dp-onpath-mismatch')
              : '';
            const animClass = changed ? 'dp-anim dp-inprogress' : '';

            const delay = (i > 0 && j > 0) ? (i * (row.length) + j) * 12 : 0; // sweep left->right, top->bottom
            return (
              <div
                key={j}
                className={`dp-cell ${stateClass} ${backtrackClass} ${animClass}`}
                title={tooltip}
                aria-label={tooltip}
                role="gridcell"
                style={animClass ? { animationDelay: `${delay}ms` } : undefined}
              >
                <div className="dp-cell-inner">
                  {arrow && <span className="dp-arrow">{arrow}</span>}
                  {cell}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default DPMatrix;



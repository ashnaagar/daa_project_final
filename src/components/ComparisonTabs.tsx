import React, { useMemo, useState } from "react";
import DPMatrix from "./DPMatrix";

interface ComparisonTabsProps {
  matrix: number[][];
  str1: string;
  str2: string;
  lcsLength: number;
  activeTab?: 'dp' | 'tree' | 'greedy';
  onTabChange?: (t: 'dp' | 'tree' | 'greedy') => void;
  tracebackPath?: [number, number][];
  playKey?: number;
  traceMode?: boolean;
  dpTimeMs?: number;
  recTimeMs?: number;
  greedyTimeMs?: number;
}

// Simple greedy LCS attempt: single pass matching
function greedyLCS(a: string, b: string): string {
  let i = 0, j = 0, out = "";
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { out += a[i]; i++; j++; }
    else j++;
  }
  return out;
}

// Build a bounded recursive call tree for visualization only
type TreeNode = { label: string; i: number; j: number; aSub: string; bSub: string; children?: TreeNode[] };
function buildLcsCallTree(a: string, b: string, i: number, j: number, depth: number, maxDepth: number): TreeNode {
  const node: TreeNode = { label: `LCS(${i},${j})`, i, j, aSub: a.slice(0, i), bSub: b.slice(0, j) };
  if (i === 0 || j === 0 || depth >= maxDepth) return node;
  if (a[i - 1] === b[j - 1]) {
    node.children = [buildLcsCallTree(a, b, i - 1, j - 1, depth + 1, maxDepth)];
  } else {
    node.children = [
      buildLcsCallTree(a, b, i - 1, j, depth + 1, maxDepth),
      buildLcsCallTree(a, b, i, j - 1, depth + 1, maxDepth)
    ];
  }
  return node;
}

const TreeView: React.FC<{ root: TreeNode; seen?: Map<string, number> }> = ({ root, seen = new Map() }) => {
  const [open, setOpen] = useState<boolean>(true);
  const key = `${root.i},${root.j}`;
  const count = (seen.get(key) ?? 0) + 1;
  seen.set(key, count);
  const isLeaf = !root.children || root.children.length === 0;
  return (
    <div style={{ marginLeft: 12 }}>
      <div style={{ cursor: 'pointer', userSelect: 'none' }} onClick={() => setOpen(v => !v)}>
        {root.children && (<span style={{ marginRight: 6 }}>{open ? '▾' : '▸'}</span>)}
        <span style={{
          padding: '2px 6px',
          borderRadius: 6,
          background: isLeaf ? 'rgba(160,160,170,0.3)' : 'rgba(255,140,0,0.25)',
          border: count > 1 ? '1px solid rgba(120,40,200,0.7)' : '1px solid rgba(255,255,255,0.18)'
        }}>
          {root.label} · [{root.aSub}|{root.bSub}]
        </span>
      </div>
      {open && root.children && (
        <div>
          {root.children.map((c, idx) => (
            <TreeView key={idx} root={c} seen={seen} />
          ))}
        </div>
      )}
    </div>
  );
};

const ComparisonTabs: React.FC<ComparisonTabsProps> = ({ matrix, str1, str2, lcsLength, activeTab, onTabChange, tracebackPath = [], playKey = 0, traceMode = false, dpTimeMs = 0, recTimeMs = 0, greedyTimeMs = 0 }) => {
  const [inner, setInner] = useState<'dp' | 'tree' | 'greedy'>('dp');
  const tab = activeTab ?? inner;
  const setTab = (t: 'dp' | 'tree' | 'greedy') => {
    if (onTabChange) onTabChange(t);
    else setInner(t);
  };

  const treeRoot = useMemo(() => buildLcsCallTree(str1, str2, str1.length, str2.length, 0, 12), [str1, str2]);
  const greedy = useMemo(() => greedyLCS(str1, str2), [str1, str2]);

  return (
    <div className="comparison-tabs">
      <style>{`
        .tabs-header { display: flex; gap: 8px; margin-bottom: 10px; flex-wrap: wrap; }
        .tab-btn { padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(0,0,0,0.1); cursor: pointer; background: transparent; }
        .active { box-shadow: 0 4px 14px rgba(0,0,0,0.12); }
        .pane { border: 1px dashed rgba(0,0,0,0.1); border-radius: 8px; padding: 10px; }
        .annotation { font-size: 12px; opacity: 0.85; margin-bottom: 8px; }
        .dp-table { border-collapse: collapse; }
        .dp-table td { border: 1px solid rgba(255,255,255,0.1); padding: 4px 6px; text-align: center; }
      `}</style>

      <div className="tabs-header">
        <button className={`tab-btn ${tab === 'tree' ? 'active' : ''}`} onClick={() => setTab('tree')}>Recursive Tree View</button>
        <button className={`tab-btn ${tab === 'dp' ? 'active' : ''}`} onClick={() => setTab('dp')}>DP Table</button>
        <button className={`tab-btn ${tab === 'greedy' ? 'active' : ''}`} onClick={() => setTab('greedy')}>Greedy Comparison</button>
      </div>

      <div className="pane">
        {tab === 'dp' && (
          <div>
            <div className="annotation">Time Complexity: O(m·n) · Time: {dpTimeMs.toFixed(1)} ms</div>
            <DPMatrix
              matrix={matrix}
              tracebackPath={tracebackPath}
              str1={str1}
              str2={str2}
              traceMode={traceMode}
              playKey={playKey}
              asTable
            />
          </div>
        )}

        {tab === 'tree' && (
          <div>
            <div className="annotation">Time Complexity: O(2^(m+n)) · Time: {recTimeMs.toFixed(1)} ms · Orange = active/internal · Grey = completed leaf · Purple border = memoizable duplicate</div>
            <TreeView root={treeRoot} />
          </div>
        )}

        {tab === 'greedy' && (
          <div>
            <div className="annotation">
              Time Complexity: O(m+n) · Time: {greedyTimeMs.toFixed(1)} ms
            </div>
            <div style={{ marginBottom: 8, opacity: 0.8 }}>DP length = {lcsLength}, Greedy length = {greedy.length}</div>
            <div>
              <div style={{ opacity: 0.8, marginBottom: 6 }}>Greedy subsequence:</div>
              <code>{greedy || '∅'}</code>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ComparisonTabs;

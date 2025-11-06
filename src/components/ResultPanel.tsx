import React, { useMemo } from "react";

interface ResultPanelProps {
  lcs: string;
  str1?: string;
  str2?: string;
}

function highlightSubsequence(base: string, subseq: string): JSX.Element {
  let i = 0;
  let j = 0;
  const parts: JSX.Element[] = [];
  while (i < base.length) {
    if (j < subseq.length && base[i] === subseq[j]) {
      parts.push(<span key={`m-${i}`} className="hl">{base[i]}</span>);
      i++; j++;
    } else {
      parts.push(<span key={`p-${i}`}>{base[i]}</span>);
      i++;
    }
  }
  return <>{parts}</>;
}

const ResultPanel: React.FC<ResultPanelProps> = ({ lcs, str1 = "", str2 = "" }) => {
  const lcsLen = lcs.length;
  const sim = useMemo(() => {
    const denom = (str1.length + str2.length) || 1;
    return Math.round((2 * lcsLen / denom) * 100);
  }, [lcsLen, str1.length, str2.length]);

  return (
    <div className="result-panel">
      <style>{`
        .result-panel .box { padding: 10px 12px; border-radius: 10px; border: 1px solid rgba(0,0,0,0.08); }
        .row { margin-top: 8px; }
        .hl { background: rgba(255, 215, 0, 0.3); padding: 0 2px; border-radius: 4px; }
        .muted { opacity: 0.85; }
      `}</style>

      <div className="box">
        <div className="row"><strong>LCS:</strong> <code>{lcs || '∅'}</code></div>
        <div className="row muted">Length: {lcsLen} • Similarity: {sim}%</div>
      </div>

      <div className="row">
        <div className="box">
          <div><strong>String A:</strong></div>
          <div style={{ wordBreak: 'break-all' }}>{highlightSubsequence(str1, lcs)}</div>
        </div>
      </div>
      <div className="row">
        <div className="box">
          <div><strong>String B:</strong></div>
          <div style={{ wordBreak: 'break-all' }}>{highlightSubsequence(str2, lcs)}</div>
        </div>
      </div>
    </div>
  );
};

export default ResultPanel;

import React from "react";

interface SummaryPanelProps {
  dpTimeMs?: number;
  recTimeMs?: number;
  greedyTimeMs?: number;
}

const SummaryPanel: React.FC<SummaryPanelProps> = ({ dpTimeMs = 0, recTimeMs = 0, greedyTimeMs = 0 }) => {
  return (
    <div className="summary-panel">
      <style>{`
        .summary-grid { display: grid; gap: 8px; }
        .row { display: flex; justify-content: space-between; gap: 8px; }
        .pill { padding: 6px 10px; border-radius: 999px; font-size: 12px; border: 1px solid rgba(255,255,255,0.12); }
        .muted { opacity: 0.85; }
        .good { background: rgba(46,204,113,0.16); border-color: rgba(46,204,113,0.5); }
        .warn { background: rgba(255, 213, 79, 0.18); border-color: rgba(255, 213, 79, 0.6); }
        .bad { background: rgba(231,76,60,0.16); border-color: rgba(231,76,60,0.55); }
      `}</style>

      <div className="summary-grid">
        <div className="row">
          <div>Recursive</div>
          <div className="pill bad">O(2^(m+n)) · {recTimeMs.toFixed(1)} ms</div>
        </div>
        <div className="row">
          <div>DP (Recommended)</div>
          <div className="pill good">O(m·n) · {dpTimeMs.toFixed(1)} ms</div>
        </div>
        <div className="row">
          <div>Greedy (approx)</div>
          <div className="pill warn">O(m+n) · {greedyTimeMs.toFixed(1)} ms</div>
        </div>
        <div className="row muted" style={{marginTop: 6}}>
          <div>Recommendation</div>
          <div className="pill good">Use DP for correct LCS</div>
        </div>
      </div>
    </div>
  );
};

export default SummaryPanel;

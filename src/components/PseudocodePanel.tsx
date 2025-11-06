import React from "react";

interface PseudocodePanelProps {
  activeIndex: number | null;
}

const lines: { key: string; text: string }[] = [
  { key: "fill_match", text: "if S1[i-1] == S2[j-1]: dp[i][j] = dp[i-1][j-1] + 1" },
  { key: "fill_else", text: "else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])" },
  { key: "fill_next", text: "move to next cell" },
  { key: "bt_match", text: "if S1[i-1] == S2[j-1]: take char; i--, j--" },
  { key: "bt_top", text: "else if dp[i-1][j] > dp[i][j-1]: i--" },
  { key: "bt_left", text: "else: j--" },
];

const PseudocodePanel: React.FC<PseudocodePanelProps> = ({ activeIndex }) => {
  return (
    <div className="pseudocode-panel">
      <style>{`
        .pcode-wrap { display: grid; gap: 8px; font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace; font-size: 13px; }
        .pcode-line { padding: 6px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.08); opacity: 0.9; }
        .pcode-line.active { background: rgba(100, 181, 246, 0.16); border-color: rgba(100, 181, 246, 0.6); box-shadow: 0 0 0 2px rgba(100,181,246,0.12) inset; }
        .pcode-header { font-weight: 700; opacity: 0.95; margin-bottom: 6px; }
      `}</style>
      <div className="pcode-header">LCS (DP) Pseudocode</div>
      <div className="pcode-wrap" role="list">
        {lines.map((ln, idx) => (
          <div
            role="listitem"
            key={ln.key}
            className={`pcode-line ${activeIndex === idx ? "active" : ""}`}
          >
            {ln.text}
          </div>
        ))}
      </div>
    </div>
  );
};

export default PseudocodePanel;

import React from "react";

interface ExplanationPanelProps {
  text: string;
}

const ExplanationPanel: React.FC<ExplanationPanelProps> = ({ text }) => {
  return (
    <div className="explain-panel">
      <style>{`
        .explain-wrap { display: grid; gap: 8px; }
        .explain-title { font-weight: 700; opacity: 0.95; }
        .explain-box { padding: 10px 12px; border: 1px solid rgba(255,255,255,0.12); border-radius: 10px; line-height: 1.45; }
      `}</style>
      <div className="explain-wrap">
        <div className="explain-title">Step-by-step Explanation</div>
        <div className="explain-box" aria-live="polite">{text || "Run the algorithm to see step-by-step explanations here."}</div>
      </div>
    </div>
  );
};

export default ExplanationPanel;

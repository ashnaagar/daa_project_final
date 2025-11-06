import React from "react";

interface ComparisonViewProps {
  dpMatrix?: number[][];
  tracebackPath?: [number, number][];
}

const ComparisonView: React.FC<ComparisonViewProps> = ({
  dpMatrix = [],
  tracebackPath = []
}) => {
  if (!dpMatrix.length) return <div>No DP Matrix yet</div>;

  return (
    <div className="comparison-view">
      {dpMatrix.map((row, i) => (
        <div key={i} className="row">
          {row.map((cell, j) => {
            const inTraceback = tracebackPath.some(
              ([x, y]) => x === i && y === j
            );
            return (
              <div
                key={j}
                className={`cell ${inTraceback ? "traceback" : ""}`}
              >
                {cell}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default ComparisonView;

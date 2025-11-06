import React from "react";

interface ControlPanelProps {
  onRun: () => void;
  onReset: () => void;
  traceMode: boolean;
  onToggleTrace: () => void;
  isPaused: boolean;
  onTogglePause: () => void;
  speed: number; // multiplier, e.g., 0.25 .. 2
  onSpeedChange: (v: number) => void;
}

const ControlPanel: React.FC<ControlPanelProps> = ({
  onRun,
  onReset,
  traceMode,
  onToggleTrace,
  isPaused,
  onTogglePause,
  speed,
  onSpeedChange,
}) => {
  return (
    <div className="control-panel">
      <style>{`
        .control-panel { display: grid; gap: 8px; }
        .row { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; }
        .toggle { display: inline-flex; align-items: center; gap: 6px; }
        .btn { padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.2); cursor: pointer; background: #2a2f55; color: #eef0ff; font-weight: 600; }
        .range { width: 160px; }
        .label { font-size: 12px; opacity: 0.85; }
      `}</style>

      <div className="row">
        <button className="btn" onClick={onRun}>Run</button>
        <button className="btn" onClick={onReset}>Reset</button>
        <button className="btn" onClick={onTogglePause}>{isPaused ? 'Resume' : 'Pause'}</button>
      </div>

      <div className="row">
        <label className="toggle">
          <input type="checkbox" checked={traceMode} onChange={onToggleTrace} />
          Trace Mode
        </label>
      </div>

      <div className="row">
        <span className="label">Speed</span>
        <input
          className="range"
          type="range"
          min={0.25}
          max={2}
          step={0.25}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
        />
        <span className="label">{speed.toFixed(2)}×</span>
      </div>
    </div>
  );
};

export default ControlPanel;

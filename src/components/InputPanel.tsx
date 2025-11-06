import React from "react";

interface InputPanelProps {
  str1: string;
  str2: string;
  onChangeStr1: (v: string) => void;
  onChangeStr2: (v: string) => void;
}

const InputPanel: React.FC<InputPanelProps> = ({ str1, str2, onChangeStr1, onChangeStr2 }) => {
  return (
    <div className="input-panel">
      <input value={str1} onChange={e => onChangeStr1(e.target.value)} placeholder="String 1" />
      <input value={str2} onChange={e => onChangeStr2(e.target.value)} placeholder="String 2" />
    </div>
  );
};

export default InputPanel;


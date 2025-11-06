import React from "react";

const TraceModeToggle: React.FC = () => {
  return (
    <label className="flex items-center space-x-2">
      <input type="checkbox" className="form-checkbox" />
      <span className="text-sm">Trace Mode</span>
    </label>
  );
};

export default TraceModeToggle;

import React from "react";

const ChallengeModeToggle: React.FC = () => {
  return (
    <label className="flex items-center space-x-2">
      <input type="checkbox" className="form-checkbox" />
      <span className="text-sm">Challenge Mode</span>
    </label>
  );
};

export default ChallengeModeToggle;

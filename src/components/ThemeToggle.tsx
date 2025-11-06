import React from 'react';

const ThemeToggle: React.FC = () => {
  const toggleTheme = () => {
    document.body.classList.toggle('dark-theme');
  };

  return (
    <button onClick={toggleTheme} className="theme-toggle">
      Switch Theme
    </button>
  );
};

export default ThemeToggle;
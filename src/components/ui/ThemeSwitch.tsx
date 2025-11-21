import React from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import '../../styles/ThemeSwitcher.css';

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <label className="switch">
      <input type="checkbox" checked={isDark} onChange={toggleTheme} />
      <span className="slider round"></span>
    </label>
  );
};

export default ThemeSwitch;

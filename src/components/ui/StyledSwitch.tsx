import React from 'react';
import '../../styles/ThemeSwitcher.css';

interface StyledSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  id?: string;
}

const StyledSwitch: React.FC<StyledSwitchProps> = ({ checked, onChange, id }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.checked);
  };
  
  return (
    <label className="switch" htmlFor={id}>
      <input id={id} type="checkbox" checked={checked} onChange={handleChange} />
      <span className="slider round"></span>
    </label>
  );
};

export default StyledSwitch;
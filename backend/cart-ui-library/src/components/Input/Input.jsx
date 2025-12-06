import React from 'react';
import './Input.css';

/**
 * Input Component
 * @param {string} type - Input type
 * @param {string} placeholder - Placeholder text
 * @param {string|number} value - Input value
 * @param {function} onChange - Change handler
 * @param {boolean} disabled - Disabled state
 * @param {string} error - Error message
 */
const Input = ({ 
  type = 'text',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  error = '',
  className = '',
  ...props 
}) => {
  return (
    <div className="cart-input-wrapper">
      <input
        type={type}
        className={`cart-input ${error ? 'cart-input--error' : ''} ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        {...props}
      />
      {error && <span className="cart-input-error">{error}</span>}
    </div>
  );
};

export default Input;

import React from 'react';
import '../../styles/counter.css';

const Counter = ({
  label,
  subLabel = '',
  value,
  onChange,
  min = 0,
  max = 99,
  disabled = false,
}) => {
  const handleDecrement = () => {
    if (value > min) onChange(value - 1);
  };

  const handleIncrement = () => {
    if (value < max) onChange(value + 1);
  };

  return (
    <div className={`counter ${disabled ? 'counter--disabled' : ''}`}>
      <div className="counter__labels">
        <span className="counter__label">{label}</span>
        {subLabel && (
          <span className="counter__sublabel">{subLabel}</span>
        )}
      </div>

      <div className="counter__controls">
        <button
          type="button"
          className="counter__btn counter__btn--decrement"
          onClick={handleDecrement}
          disabled={disabled || value <= min}
          aria-label={`Decrease ${label}`}
        >
          −
        </button>

        <span className="counter__value">{value}</span>

        <button
          type="button"
          className="counter__btn counter__btn--increment"
          onClick={handleIncrement}
          disabled={disabled || value >= max}
          aria-label={`Increase ${label}`}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;
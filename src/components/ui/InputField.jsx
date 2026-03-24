import React, { useState } from 'react';
import '../../styles/inputfield.css';

const InputField = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  onBlur,
  error = '',
  success = false,
  disabled = false,
  required = false,
  icon = null,          // left icon
  rightIcon = null,     // right icon (e.g. eye toggle)
  onRightIconClick,
  hint = '',            // helper text below input
  className = '',
  ...rest
}) => {
  const [focused, setFocused] = useState(false);

  const wrapperClasses = [
    'input-field',
    focused ? 'input-field--focused' : '',
    error ? 'input-field--error' : '',
    success ? 'input-field--success' : '',
    disabled ? 'input-field--disabled' : '',
    icon ? 'input-field--has-icon' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={wrapperClasses}>
      {label && (
        <label className="input-field__label" htmlFor={name}>
          {label}
          {required && <span className="input-field__required">*</span>}
        </label>
      )}

      <div className="input-field__wrapper">
        {icon && (
          <span className="input-field__icon input-field__icon--left">
            {icon}
          </span>
        )}

        <input
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          onBlur={(e) => {
            setFocused(false);
            onBlur && onBlur(e);
          }}
          onFocus={() => setFocused(true)}
          disabled={disabled}
          required={required}
          className="input-field__input"
          aria-invalid={!!error}
          aria-describedby={
            error ? `${name}-error` : hint ? `${name}-hint` : undefined
          }
          {...rest}
        />

        {rightIcon && (
          <button
            type="button"
            className="input-field__icon input-field__icon--right"
            onClick={onRightIconClick}
            tabIndex={-1}
            aria-label="Toggle"
          >
            {rightIcon}
          </button>
        )}
      </div>

      {error && (
        <p className="input-field__error" id={`${name}-error`} role="alert">
          {error}
        </p>
      )}

      {!error && hint && (
        <p className="input-field__hint" id={`${name}-hint`}>
          {hint}
        </p>
      )}
    </div>
  );
};

export default InputField;
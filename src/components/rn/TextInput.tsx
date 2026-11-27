import React from 'react';
import { BaseRNProps, flattenStyle } from './types';

export interface TextInputProps extends BaseRNProps, Omit<React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement>, 'style' | 'onChange'> {
  value?: string;
  onChangeText?: (text: string) => void;
  multiline?: boolean;
  numberOfLines?: number;
  placeholder?: string;
  secureTextEntry?: boolean;
}

export const TextInput = React.forwardRef<HTMLInputElement | HTMLTextAreaElement, TextInputProps>(({
  value,
  onChangeText,
  multiline = false,
  numberOfLines = 4,
  placeholder,
  secureTextEntry = false,
  style,
  accessibilityLabel,
  disabled,
  className,
  ...rest
}, ref) => {
  const defaultStyle: React.CSSProperties = {
    boxSizing: 'border-box',
    width: '100%',
    fontFamily: 'var(--font-sans)',
    fontSize: '14px',
    lineHeight: '20px',
    color: 'var(--color-on-surface)',
    backgroundColor: 'var(--color-surface-container-low)',
    border: '1px solid var(--color-border-delicate)',
    borderRadius: '12px',
    padding: multiline ? '12px 16px' : '0 16px',
    height: multiline ? 'auto' : '48px',
    outline: 'none',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease',
    ...flattenStyle(style),
  };

  if (multiline) {
    return (
      <textarea
        ref={ref as React.Ref<HTMLTextAreaElement>}
        value={value}
        onChange={(e) => onChangeText?.(e.target.value)}
        placeholder={placeholder}
        rows={numberOfLines}
        disabled={disabled}
        aria-label={accessibilityLabel}
        style={defaultStyle}
        className={className}
        {...(rest as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
      />
    );
  }

  return (
    <input
      ref={ref as React.Ref<HTMLInputElement>}
      type={secureTextEntry ? 'password' : 'text'}
      value={value}
      onChange={(e) => onChangeText?.(e.target.value)}
      placeholder={placeholder}
      disabled={disabled}
      aria-label={accessibilityLabel}
      style={defaultStyle}
      className={className}
      {...(rest as React.InputHTMLAttributes<HTMLInputElement>)}
    />
  );
});

TextInput.displayName = 'RNTextInput';

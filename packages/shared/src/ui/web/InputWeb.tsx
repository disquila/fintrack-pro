import React, { forwardRef } from 'react';

import { cn } from '../../lib';

type InputSize = 'sm' | 'md' | 'lg';
type InputVariant = 'default' | 'amount';

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: InputSize;
  /** `default` — обычное поле. `amount` — крупное поле с underline для сумм (игнорирует `size`, `leftIcon`, `rightIcon`). */
  variant?: InputVariant;
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  /** Доп. элемент справа от поля. Только для `variant="amount"` (например, знак валюты ₽). */
  rightAddon?: React.ReactNode;
  containerClassName?: string;
  fullWidth?: boolean;
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-5 py-4 text-lg',
};

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      size = 'md',
      variant = 'default',
      label,
      error,
      success,
      hint,
      leftIcon,
      rightIcon,
      rightAddon,
      containerClassName,
      fullWidth = true,
      className,
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const inputId = id ?? `input-${generatedId}`;
    const describedBy = error ? `${inputId}-error` : success ? `${inputId}-success` : hint ? `${inputId}-hint` : undefined;

    const messages = (
      <>
        {error && (
          <p id={`${inputId}-error`} className={'mt-1.5 text-sm text-danger-700'}>
            {error}
          </p>
        )}
        {success && !error && (
          <p id={`${inputId}-success`} className={'mt-1.5 text-sm text-primary-700'}>
            {success}
          </p>
        )}
        {hint && !error && !success && (
          <p id={`${inputId}-hint`} className={'mt-1.5 text-sm text-foreground/60'}>
            {hint}
          </p>
        )}
      </>
    );

    if (variant === 'amount') {
      return (
        <div className={cn(fullWidth && 'w-full', containerClassName)}>
          {label && <p className={'block text-xs sm:text-sm text-foreground/60 mb-1'}>{label}</p>}
          <div
            className={cn('flex items-baseline gap-2 border-b-2 pb-1', disabled ? 'border-primary-200' : error ? 'border-danger-500' : 'border-primary-500')}>
            <input
              ref={ref}
              id={inputId}
              disabled={disabled}
              aria-invalid={!!error}
              aria-describedby={describedBy}
              className={cn(
                'w-full bg-transparent outline-none border-0 rounded-none',
                'text-3xl sm:text-4xl font-semibold px-0 py-0',
                'placeholder:text-foreground/30',
                disabled ? 'text-foreground/40 cursor-not-allowed' : undefined,
                className,
              )}
              {...props}
            />
            {rightAddon && <span className={'text-xl sm:text-2xl text-foreground/40 font-light shrink-0'}>{rightAddon}</span>}
          </div>
          {messages}
        </div>
      );
    }

    const state: 'default' | 'error' | 'success' = error ? 'error' : success ? 'success' : 'default';
    const stateBorderClass = {
      default: 'border-primary-200 focus:border-primary-500 focus:ring-primary-200',
      error: 'border-danger-500 focus:border-danger-500 focus:ring-danger-200',
      success: 'border-primary-500 focus:border-primary-500 focus:ring-primary-200',
    }[state];

    return (
      <div className={cn(fullWidth && 'w-full', containerClassName)}>
        {label && (
          <label htmlFor={inputId} className={'block text-sm font-medium text-mahogany mb-1.5'}>
            {label}
          </label>
        )}
        <div className={'relative'}>
          {leftIcon && <div className={'absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none'}>{leftIcon}</div>}
          <input
            ref={ref}
            id={inputId}
            disabled={disabled}
            aria-invalid={!!error}
            aria-describedby={describedBy}
            className={cn(
              'w-full rounded-lg border',
              'transition-all duration-200 ease-in-out outline-none',
              'placeholder:text-foreground/40',
              disabled ? 'bg-primary-50 text-foreground/40 border-primary-200 cursor-not-allowed' : cn('bg-white', stateBorderClass),
              sizeClasses[size],
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              className,
            )}
            {...props}
          />
          {rightIcon && <div className={'absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none'}>{rightIcon}</div>}
        </div>
        {messages}
      </div>
    );
  },
);

Input.displayName = 'Input';

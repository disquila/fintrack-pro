import React, { useCallback } from 'react';

import { cn } from '../../lib';

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium cursor-pointer transition-colors ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
  'disabled:opacity-50 disabled:cursor-not-allowed';

const variantClasses = {
  primary: 'border border-primary-500 bg-primary-500 text-white hover:bg-primary-600 hover:border-primary-600 focus-visible:ring-primary-500',
  secondary: 'border border-foreground bg-foreground text-white hover:bg-primary-500 hover:border-primary-500 focus-visible:ring-primary-500',
  outline: 'border border-primary-500 text-primary-700 hover:bg-primary-100 hover:border-primary-600 focus-visible:ring-primary-500',
  ghost: 'border border-transparent text-foreground hover:bg-primary-100 hover:text-mahogany focus-visible:ring-primary-500',
  danger: 'border border-danger-600 bg-danger-600 text-white hover:bg-danger-700 hover:border-danger-700 focus-visible:ring-danger-500',
  'danger-ghost': 'border border-transparent text-danger-600 hover:bg-danger-50 hover:text-danger-700 focus-visible:ring-danger-500',
} as const;

const sizeClasses = {
  sm: 'h-8 px-3 text-xs',
  md: 'h-10 px-4 text-sm',
  lg: 'h-11 px-6 text-base',
  icon: 'h-9 w-9 p-0',
} as const;

export type ButtonVariant = keyof typeof variantClasses;
export type ButtonSize = keyof typeof sizeClasses;

export interface ButtonVariantOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

export function buttonVariants(opts: ButtonVariantOptions = {}): string {
  const { variant = 'primary', size = 'md', fullWidth } = opts;
  return cn(baseClasses, variantClasses[variant], sizeClasses[size], fullWidth && 'w-full');
}

export interface ButtonProps<T = never> extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'onClick'>, ButtonVariantOptions {
  loading?: boolean;
  title?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  onClick?: (arg: [T] extends [never] ? React.MouseEvent<HTMLButtonElement> : T) => void | Promise<void>;
  context?: T;
  type?: 'button' | 'submit' | 'reset';
}

export function Button<T = never>({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  title,
  type = 'button',
  leftIcon,
  rightIcon,
  className,
  onClick,
  context,
  children,
  disabled,
  ...rest
}: ButtonProps<T>) {
  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      let result: void | Promise<void>;
      if (context !== undefined) {
        result = (onClick as ((c: T) => void | Promise<void>) | undefined)?.(context);
      } else {
        result = (onClick as ((e: React.MouseEvent<HTMLButtonElement>) => void | Promise<void>) | undefined)?.(e);
      }
      if (result instanceof Promise) result.catch(console.error);
    },
    [onClick, context],
  );

  const isDisabled = disabled || loading;

  return (
    <button
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      type={type}
      disabled={isDisabled}
      title={title}
      onClick={handleClick}
      {...rest}>
      {loading ? (
        'Загрузка...'
      ) : (
        <>
          {leftIcon}
          {children}
          {rightIcon}
        </>
      )}
    </button>
  );
}

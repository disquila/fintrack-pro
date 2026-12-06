import React, { useCallback } from 'react';
import { Pressable, type PressableProps, Text, type ViewStyle } from 'react-native';

import { cn } from '../../lib';

const baseClasses = 'flex-row items-center justify-center gap-2 rounded-lg font-medium';

const variantClasses = {
  primary: 'border border-primary-500 bg-primary-500',
  secondary: 'border border-foreground bg-foreground',
  outline: 'border border-primary-500',
  ghost: 'border border-transparent',
  danger: 'border border-danger-600 bg-danger-600',
  'danger-ghost': 'border border-transparent',
} as const;

const textColorClasses = {
  primary: 'text-white',
  secondary: 'text-white',
  outline: 'text-primary-700',
  ghost: 'text-foreground',
  danger: 'text-white',
  'danger-ghost': 'text-danger-600',
} as const;

const sizeClasses = {
  sm: 'h-8 px-3',
  md: 'h-10 px-4',
  lg: 'h-11 px-6',
  icon: 'h-9 w-9 p-0',
} as const;

const sizeTextClasses = {
  sm: 'text-xs',
  md: 'text-sm',
  lg: 'text-base',
  icon: 'text-xl',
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

export interface ButtonProps<T = never> extends Omit<PressableProps, 'onPress' | 'children' | 'style'> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  disabled?: boolean;
  children?: React.ReactNode;
  onClick?: (arg: [T] extends [never] ? Parameters<NonNullable<PressableProps['onPress']>>[0] : T) => void | Promise<void>;
  context?: T;
}

export function Button<T = never>({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  leftIcon,
  rightIcon,
  className,
  onClick,
  context,
  children,
  disabled,
  ...rest
}: ButtonProps<T>) {
  const handlePress = useCallback(
    (e: Parameters<NonNullable<PressableProps['onPress']>>[0]) => {
      let result: void | Promise<void>;
      if (context !== undefined) {
        result = (onClick as ((c: T) => void | Promise<void>) | undefined)?.(context);
      } else {
        result = (onClick as ((e: Parameters<NonNullable<PressableProps['onPress']>>[0]) => void | Promise<void>) | undefined)?.(e);
      }
      if (result instanceof Promise) result.catch(console.error);
    },
    [onClick, context],
  );

  const isDisabled = disabled || loading;
  const textClasses = cn('font-medium', textColorClasses[variant], sizeTextClasses[size]);

  const pressableStyle = useCallback(({ pressed }: { pressed: boolean }): ViewStyle => ({ opacity: isDisabled ? 0.5 : pressed ? 0.7 : 1 }), [isDisabled]);

  return (
    <Pressable
      onPress={handlePress}
      disabled={isDisabled}
      accessibilityRole={'button'}
      accessibilityState={{ disabled: isDisabled }}
      className={cn(buttonVariants({ variant, size, fullWidth }), className)}
      style={pressableStyle}
      {...rest}>
      {loading ? (
        <Text className={textClasses}>Загрузка...</Text>
      ) : (
        <>
          {leftIcon}
          {typeof children === 'string' ? <Text className={textClasses}>{children}</Text> : children}
          {rightIcon}
        </>
      )}
    </Pressable>
  );
}

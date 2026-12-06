import React, { forwardRef } from 'react';
import { Text, TextInput, type TextInputProps, View } from 'react-native';

import { cn, withOpacity } from '../../lib';

type InputSize = 'sm' | 'md' | 'lg';
type InputVariant = 'default' | 'amount';
type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'date';

const FOREGROUND = '#7e8772';
const PLACEHOLDER_COLOR = withOpacity(FOREGROUND, 0.4);
const PLACEHOLDER_COLOR_MUTED = withOpacity(FOREGROUND, 0.3);

export interface InputProps extends Omit<TextInputProps, 'style'> {
  size?: InputSize;
  variant?: InputVariant;
  type?: InputType;
  label?: string;
  error?: string;
  success?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  rightAddon?: React.ReactNode;
  containerClassName?: string;
  fullWidth?: boolean;
  disabled?: boolean;
}

const sizeClasses: Record<InputSize, string> = {
  sm: 'px-3 py-2 text-sm',
  md: 'px-4 py-3 text-base',
  lg: 'px-5 py-4 text-lg',
};

const keyboardTypeMap: Record<InputType, TextInputProps['keyboardType']> = {
  text: 'default',
  email: 'email-address',
  password: 'default',
  number: 'numeric',
  tel: 'phone-pad',
  date: 'numbers-and-punctuation',
};

const textContentTypeMap: Record<string, TextInputProps['textContentType']> = {
  email: 'emailAddress',
  'current-password': 'password',
  'new-password': 'newPassword',
  name: 'name',
  tel: 'telephoneNumber',
};

export const Input = forwardRef<TextInput, InputProps>(
  (
    {
      size = 'md',
      variant = 'default',
      type = 'text',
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
      editable,
      secureTextEntry,
      keyboardType,
      autoComplete,
      disabled,
      ...rest
    },
    ref,
  ) => {
    const isDisabled = disabled ?? editable === false;
    const isPassword = type === 'password';
    const resolvedKeyboardType = keyboardType ?? keyboardTypeMap[type];
    const resolvedSecureTextEntry = secureTextEntry ?? isPassword;
    const resolvedTextContentType = typeof autoComplete === 'string' ? textContentTypeMap[autoComplete] : undefined;

    const messages = (
      <>
        {error && <Text className={'mt-1.5 text-sm text-danger-700'}>{error}</Text>}
        {success && !error && <Text className={'mt-1.5 text-sm text-primary-700'}>{success}</Text>}
        {hint && !error && !success && <Text className={'mt-1.5 text-sm text-foreground/60'}>{hint}</Text>}
      </>
    );

    if (variant === 'amount') {
      return (
        <View className={cn(fullWidth && 'w-full', containerClassName)}>
          {label && <Text className={'block text-xs text-foreground/60 mb-1'}>{label}</Text>}
          <View
            className={cn(
              'flex-row items-baseline gap-2 border-b-2 pb-1',
              isDisabled ? 'border-primary-200' : error ? 'border-danger-500' : 'border-primary-500',
            )}>
            <TextInput
              ref={ref}
              editable={!isDisabled}
              keyboardType={resolvedKeyboardType}
              placeholderTextColor={PLACEHOLDER_COLOR_MUTED}
              className={cn('flex-1 bg-transparent text-3xl font-semibold px-0 py-0', isDisabled ? 'text-foreground/40' : 'text-foreground', className)}
              {...rest}
            />
            {rightAddon && <Text className={'text-xl text-foreground/40 font-light'}>{rightAddon}</Text>}
          </View>
          {messages}
        </View>
      );
    }

    const state: 'default' | 'error' | 'success' = error ? 'error' : success ? 'success' : 'default';
    const stateBorderClass = {
      default: 'border-primary-200',
      error: 'border-danger-500',
      success: 'border-primary-500',
    }[state];

    return (
      <View className={cn(fullWidth && 'w-full', containerClassName)}>
        {label && <Text className={'block text-sm font-medium text-mahogany mb-1.5'}>{label}</Text>}
        <View className={'relative'}>
          {leftIcon && <View className={'absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none'}>{leftIcon}</View>}
          <TextInput
            ref={ref}
            editable={!isDisabled}
            keyboardType={resolvedKeyboardType}
            secureTextEntry={resolvedSecureTextEntry}
            textContentType={resolvedTextContentType}
            autoComplete={autoComplete}
            accessibilityLabel={label}
            placeholderTextColor={PLACEHOLDER_COLOR}
            className={cn(
              'w-full rounded-lg border',
              isDisabled ? 'bg-primary-50 text-foreground/40 border-primary-200' : cn('bg-white text-foreground', stateBorderClass),
              sizeClasses[size],
              leftIcon && 'pl-10',
              rightIcon && 'pr-10',
              className,
            )}
            {...rest}
          />
          {rightIcon && <View className={'absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none'}>{rightIcon}</View>}
        </View>
        {messages}
      </View>
    );
  },
);

Input.displayName = 'Input';

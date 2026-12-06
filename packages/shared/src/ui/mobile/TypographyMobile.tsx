import React from 'react';
import { Text, type TextProps } from 'react-native';

import { cn } from '../../lib';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption';
type TypographyColor = 'primary' | 'secondary' | 'muted' | 'white' | 'error' | 'mahogany' | 'danger' | 'success';
type TypographyAlign = 'left' | 'center' | 'right';
type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold';

export interface TypographyProps extends TextProps {
  children: React.ReactNode;
  variant?: TypographyVariant;
  color?: TypographyColor;
  align?: TypographyAlign;
  weight?: TypographyWeight;
  numberOfLines?: 1 | 2 | 3;
  className?: string;
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: 'text-3xl font-bold',
  h2: 'text-2xl font-semibold',
  h3: 'text-xl font-semibold',
  h4: 'text-lg font-semibold',
  body: 'text-base',
  caption: 'text-xs',
};

const colorClasses: Record<TypographyColor, string> = {
  primary: 'text-mahogany',
  secondary: 'text-foreground',
  muted: 'text-foreground/60',
  white: 'text-white',
  error: 'text-danger-700',
  mahogany: 'text-mahogany',
  danger: 'text-danger-700',
  success: 'text-primary-700',
};

const alignClasses: Record<TypographyAlign, string> = {
  left: 'text-left',
  center: 'text-center',
  right: 'text-right',
};

const weightClasses: Record<TypographyWeight, string> = {
  normal: 'font-normal',
  medium: 'font-medium',
  semibold: 'font-semibold',
  bold: 'font-bold',
};

export function Typography({
  children,
  variant = 'body',
  color = 'primary',
  align = 'left',
  weight = 'normal',
  numberOfLines,
  className,
  ...rest
}: TypographyProps) {
  return (
    <Text
      numberOfLines={numberOfLines}
      className={cn(variantClasses[variant], colorClasses[color], alignClasses[align], weightClasses[weight], className)}
      {...rest}>
      {children}
    </Text>
  );
}

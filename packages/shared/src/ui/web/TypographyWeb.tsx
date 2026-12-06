import React from 'react';

import { cn } from '../../lib';

type TypographyVariant = 'h1' | 'h2' | 'h3' | 'h4' | 'body' | 'caption';
type TypographyColor = 'primary' | 'secondary' | 'muted' | 'white' | 'error' | 'mahogany' | 'danger' | 'success';
type TypographyAlign = 'left' | 'center' | 'right';
type TypographyWeight = 'normal' | 'medium' | 'semibold' | 'bold';

export interface TypographyProps {
  children: React.ReactNode;
  variant?: TypographyVariant;
  color?: TypographyColor;
  align?: TypographyAlign;
  weight?: TypographyWeight;
  numberOfLines?: 1 | 2 | 3;
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
}

const variantClasses: Record<TypographyVariant, string> = {
  h1: 'text-3xl sm:text-4xl md:text-5xl font-bold',
  h2: 'text-2xl sm:text-3xl md:text-4xl font-semibold',
  h3: 'text-xl sm:text-2xl md:text-3xl font-semibold',
  h4: 'text-lg sm:text-xl md:text-2xl font-semibold',
  body: 'text-base',
  caption: 'text-xs sm:text-sm',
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

const numberOfLinesClasses: Record<1 | 2 | 3, string> = {
  1: 'line-clamp-1',
  2: 'line-clamp-2',
  3: 'line-clamp-3',
};

const defaultTag: Record<TypographyVariant, keyof React.JSX.IntrinsicElements> = {
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  caption: 'p',
};

export function Typography({
  children,
  variant = 'body',
  color = 'primary',
  align = 'left',
  weight = 'normal',
  numberOfLines,
  as,
  className,
}: TypographyProps) {
  const Tag = as ?? defaultTag[variant];
  return React.createElement(
    Tag,
    {
      className: cn(
        variantClasses[variant],
        colorClasses[color],
        alignClasses[align],
        weightClasses[weight],
        numberOfLines && numberOfLinesClasses[numberOfLines],
        className,
      ),
    },
    children,
  );
}

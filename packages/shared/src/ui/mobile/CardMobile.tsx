import React from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '../../lib';

export interface CardProps extends ViewProps {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  className?: string;
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
} as const;

const shadow = { boxShadow: '0px 1px 2px rgba(0, 0, 0, 0.05)' };

export function Card({ children, padding = 'md', className, style, ...rest }: CardProps) {
  return (
    <View className={cn('bg-white rounded-xl border border-primary-100', paddingClasses[padding], className)} style={[shadow, style]} {...rest}>
      {children}
    </View>
  );
}

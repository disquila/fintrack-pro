import React from 'react';

import { cn } from '../../lib';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

const paddingClasses = {
  none: 'p-0',
  sm: 'p-3 sm:p-4',
  md: 'p-4 sm:p-6',
  lg: 'p-6 sm:p-8',
} as const;

export function Card({ children, padding = 'md', className, ...rest }: CardProps) {
  return (
    <div className={cn('bg-white rounded-xl shadow-sm border border-primary-100', paddingClasses[padding], className)} {...rest}>
      {children}
    </div>
  );
}

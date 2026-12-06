import React from 'react';
import { Link as RouterLink } from 'react-router-dom';

import { cn } from '../../lib';

export interface LinkProps {
  to: string;
  children: React.ReactNode;
  variant?: 'inline' | 'plain';
  className?: string;
  replace?: boolean;
}

const inlineClasses = 'font-medium text-primary-600 hover:text-primary-500 underline underline-offset-2 transition-colors';

export function Link({ to, children, variant = 'inline', className, replace }: LinkProps) {
  return (
    <RouterLink to={to} replace={replace} className={variant === 'inline' ? cn(inlineClasses, className) : className}>
      {children}
    </RouterLink>
  );
}

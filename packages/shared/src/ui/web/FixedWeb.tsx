import React from 'react';

import { cn } from '../../lib';

export interface FixedProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  position: 'top' | 'bottom';
}

export function Fixed({ children, position, className, style, ...rest }: FixedProps) {
  return (
    <div
      className={cn('fixed inset-x-0 z-50', position === 'top' ? 'top-0' : 'bottom-0', className)}
      style={position === 'bottom' ? { paddingBottom: 'env(safe-area-inset-bottom)', ...style } : { paddingTop: 'env(safe-area-inset-top)', ...style }}
      {...rest}>
      {children}
    </div>
  );
}

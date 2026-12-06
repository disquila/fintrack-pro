import React from 'react';

import { cn } from '../../lib';

export interface ScreenProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
}

export function Screen({ children, className, style, ...rest }: ScreenProps) {
  return (
    <div
      className={cn('min-h-screen flex flex-col bg-background relative', className)}
      style={{ paddingTop: 'env(safe-area-inset-top)', paddingBottom: 'env(safe-area-inset-bottom)', ...style }}
      {...rest}>
      {children}
    </div>
  );
}

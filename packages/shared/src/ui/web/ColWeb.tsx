import React from 'react';

import { cn } from '../../lib';

export interface ColProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

export function Col({ children, className, ...rest }: ColProps) {
  return (
    <div className={cn('flex flex-col', className)} {...rest}>
      {children}
    </div>
  );
}

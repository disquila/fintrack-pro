import React from 'react';

import { cn } from '../../lib';

export interface RowProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  reverse?: boolean;
}

export function Row({ children, reverse, className, ...rest }: RowProps) {
  return (
    <div className={cn('flex flex-row', reverse && 'flex-row-reverse', className)} {...rest}>
      {children}
    </div>
  );
}

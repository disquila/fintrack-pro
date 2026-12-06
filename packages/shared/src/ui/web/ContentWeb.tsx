import React from 'react';

import { cn } from '../../lib';

export interface ContentProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
  padded?: boolean;
  centered?: boolean;
  scroll?: boolean;
}

const maxWidthClasses = {
  sm: 'max-w-screen-sm',
  md: 'max-w-screen-md',
  lg: 'max-w-screen-lg',
  xl: 'max-w-screen-xl',
  full: 'max-w-full',
} as const;

export function Content({ children, className, maxWidth = 'xl', padded = false, centered = false, scroll = true, ...rest }: ContentProps) {
  return (
    <div className={cn(scroll ? 'flex-1 overflow-y-auto' : 'w-full')}>
      <div
        className={cn(
          'mx-auto w-full',
          maxWidthClasses[maxWidth],
          padded && 'px-4 sm:px-6 lg:px-8',
          centered && 'min-h-full flex flex-col justify-center items-center py-6 sm:py-8',
          className,
        )}
        {...rest}>
        {children}
      </div>
    </div>
  );
}

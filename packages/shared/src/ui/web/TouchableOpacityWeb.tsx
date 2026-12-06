import React from 'react';

import { cn } from '../../lib';

export interface TouchableOpacityProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'type'> {
  children: React.ReactNode;
  type?: 'button' | 'submit' | 'reset';
}

export function TouchableOpacity({ children, className, type = 'button', ...rest }: TouchableOpacityProps) {
  return (
    <button
      type={type}
      className={cn(
        'cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2',
        className,
      )}
      {...rest}>
      {children}
    </button>
  );
}

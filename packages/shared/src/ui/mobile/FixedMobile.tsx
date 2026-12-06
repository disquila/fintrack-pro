import React from 'react';
import { View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '../../lib';

export interface FixedProps extends ViewProps {
  children: React.ReactNode;
  position: 'top' | 'bottom';
  className?: string;
}

export function Fixed({ children, position, className, style, ...rest }: FixedProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      className={cn('absolute left-0 right-0 z-50', position === 'top' ? 'top-0' : 'bottom-0', className)}
      style={[position === 'bottom' ? { paddingBottom: insets.bottom } : { paddingTop: insets.top }, style]}
      {...rest}>
      {children}
    </View>
  );
}

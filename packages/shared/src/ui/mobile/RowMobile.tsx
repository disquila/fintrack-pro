import React from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '../../lib';

export interface RowProps extends ViewProps {
  children?: React.ReactNode;
  reverse?: boolean;
  className?: string;
}

export function Row({ children, reverse, className, ...rest }: RowProps) {
  return (
    <View className={cn('flex flex-row', reverse && 'flex-row-reverse', className)} {...rest}>
      {children}
    </View>
  );
}

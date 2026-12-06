import React from 'react';
import { View, type ViewProps } from 'react-native';

import { cn } from '../../lib';

export interface ColProps extends ViewProps {
  children?: React.ReactNode;
  className?: string;
}

export function Col({ children, className, ...rest }: ColProps) {
  return (
    <View className={cn('flex flex-col', className)} {...rest}>
      {children}
    </View>
  );
}

import React from 'react';
import { View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '../../lib';

export interface ScreenProps extends ViewProps {
  children: React.ReactNode;
  className?: string;
}

export function Screen({ children, className, style, ...rest }: ScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View className={cn('flex-1 flex flex-col bg-background', className)} style={[{ paddingTop: insets.top }, style]} {...rest}>
      {children}
    </View>
  );
}

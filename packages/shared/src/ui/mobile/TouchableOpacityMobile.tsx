import React, { useCallback } from 'react';
import { Pressable, type PressableProps, type ViewStyle } from 'react-native';

export interface TouchableOpacityProps extends Omit<PressableProps, 'onPress' | 'style'> {
  children: React.ReactNode;
  onClick?: (event: Parameters<NonNullable<PressableProps['onPress']>>[0]) => void;
  className?: string;
  disabled?: boolean;
}

export function TouchableOpacity({ children, onClick, className, disabled, ...rest }: TouchableOpacityProps) {
  const pressableStyle = useCallback(({ pressed }: { pressed: boolean }): ViewStyle => ({ opacity: disabled ? 0.5 : pressed ? 0.7 : 1 }), [disabled]);

  return (
    <Pressable
      onPress={onClick}
      disabled={disabled}
      accessibilityRole={'button'}
      accessibilityState={{ disabled }}
      className={className}
      style={pressableStyle}
      {...rest}>
      {children}
    </Pressable>
  );
}

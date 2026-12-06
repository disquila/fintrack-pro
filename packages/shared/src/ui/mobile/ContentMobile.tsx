import React from 'react';
import { ScrollView, type ScrollViewProps, View, type ViewProps } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { cn } from '../../lib';

export interface ContentProps extends Omit<ScrollViewProps, 'children'> {
  children: React.ReactNode;
  padded?: boolean;
  centered?: boolean;
  scroll?: boolean;
  className?: string;
}

export function Content({ children, className, padded = false, centered = false, scroll = true, contentContainerStyle, ...rest }: ContentProps) {
  const insets = useSafeAreaInsets();

  const innerClasses = cn('w-full', padded && 'px-4', centered && 'flex-1 justify-center items-center py-6', className);

  const innerStyle = [{ paddingBottom: insets.bottom }, centered && { flexGrow: 1 }, contentContainerStyle];

  if (!scroll) {
    return (
      <View className={'w-full'} {...(rest as ViewProps)}>
        <View className={innerClasses} style={innerStyle}>
          {children}
        </View>
      </View>
    );
  }

  return (
    <ScrollView
      className={'flex-1'}
      contentContainerClassName={innerClasses}
      contentContainerStyle={innerStyle}
      keyboardShouldPersistTaps={'handled'}
      showsVerticalScrollIndicator={false}
      {...rest}>
      {children}
    </ScrollView>
  );
}

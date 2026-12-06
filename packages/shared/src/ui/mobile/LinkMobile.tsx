import React, { useCallback } from 'react';
import { Pressable, Text } from 'react-native';
import { useRouter } from 'expo-router';

import { cn } from '../../lib';

export interface LinkProps {
  to: string;
  children: React.ReactNode;
  variant?: 'inline' | 'plain';
  className?: string;
  replace?: boolean;
  'aria-current'?: 'page' | undefined;
}

const inlineClasses = 'font-medium text-primary-600 underline';

export function Link({ to, children, variant = 'inline', className, replace, 'aria-current': ariaCurrent }: LinkProps) {
  const router = useRouter();
  const isActive = ariaCurrent === 'page';

  const handlePress = useCallback(() => {
    if (replace) {
      router.replace(to);
    } else {
      router.push(to);
    }
  }, [router, to, replace]);

  if (variant === 'inline') {
    return (
      <Text onPress={handlePress} className={cn(inlineClasses, className)}>
        {children}
      </Text>
    );
  }

  return (
    <Pressable onPress={handlePress} className={className} accessibilityRole={'link'} accessibilityState={{ selected: isActive }}>
      {children}
    </Pressable>
  );
}

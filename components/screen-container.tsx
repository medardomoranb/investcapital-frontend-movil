// components/screen-container.tsx
import React from 'react';
import { View, ViewProps } from 'react-native';
import { SafeAreaView, Edge } from 'react-native-safe-area-context';
import { cn } from '@/lib/utils';

export interface ScreenContainerProps extends ViewProps {
  edges?: Edge[];
  safeArea?: boolean;
}

export const ScreenContainer = ({
  children,
  className,
  edges = ['top', 'bottom'],
  safeArea = true,
  ...props
}: ScreenContainerProps) => {
  const Container = safeArea ? SafeAreaView : View;

  return (
    <Container
      className={cn('flex-1 bg-background', className)}
      edges={edges}
      {...props}
    >
      {children}
    </Container>
  );
};
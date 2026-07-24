// components/themed-view.tsx
import React from 'react';
import { View, ViewProps } from 'react-native';
import { useColors } from '@/hooks/use-colors';

interface ThemedViewProps extends ViewProps {
  variant?: 'primary' | 'secondary' | 'card';
}

export const ThemedView = ({ variant = 'primary', style, ...props }: ThemedViewProps) => {
  const colors = useColors();
  
  const getBackgroundColor = () => {
    switch (variant) {
      case 'secondary': return colors.background;
      case 'card': return colors.card;
      default: return colors.background;
    }
  };

  return (
    <View style={[{ backgroundColor: getBackgroundColor() }, style]} {...props} />
  );
};
// components/SwipeContainer.tsx
import React from 'react';
import { View, ViewProps, StyleSheet } from 'react-native';
import { useSwipe } from '../hooks/useSwipe';

interface SwipeContainerProps extends ViewProps {
  onSwipeLeft?: () => void;
  onSwipeRight?: () => void;
  onSwipeUp?: () => void;
  onSwipeDown?: () => void;
  children: React.ReactNode;
}

export const SwipeContainer = ({
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp,
  onSwipeDown,
  children,
  style,
  ...props
}: SwipeContainerProps) => {
  const { panResponder } = useSwipe(onSwipeLeft, onSwipeRight, onSwipeUp, onSwipeDown);

  return (
    <View style={[styles.container, style]} {...panResponder.panHandlers} {...props}>
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
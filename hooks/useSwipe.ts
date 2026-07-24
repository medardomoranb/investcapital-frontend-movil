// hooks/useSwipe.ts
import { useState, useRef } from 'react';
import { PanResponder, GestureResponderEvent, PanResponderGestureState } from 'react-native';
import { SWIPE_THRESHOLD, SWIPE_TIMEOUT } from '../constants/gestures';

type SwipeDirection = 'left' | 'right' | 'up' | 'down' | null;

export const useSwipe = (
  onSwipeLeft?: () => void,
  onSwipeRight?: () => void,
  onSwipeUp?: () => void,
  onSwipeDown?: () => void
) => {
  const [swipeDirection, setSwipeDirection] = useState<SwipeDirection>(null);
  const startX = useRef(0);
  const startY = useRef(0);
  const startTime = useRef(0);

  const panResponder = PanResponder.create({
    onStartShouldSetPanResponder: () => true,
    onMoveShouldSetPanResponder: () => true,
    onPanResponderGrant: (evt: GestureResponderEvent) => {
      startX.current = evt.nativeEvent.pageX;
      startY.current = evt.nativeEvent.pageY;
      startTime.current = Date.now();
    },
    onPanResponderRelease: (evt: GestureResponderEvent, gestureState: PanResponderGestureState) => {
      const endX = evt.nativeEvent.pageX;
      const endY = evt.nativeEvent.pageY;
      const deltaX = endX - startX.current;
      const deltaY = endY - startY.current;
      const elapsedTime = Date.now() - startTime.current;

      // Solo considerar si el gesto fue rápido (menos de 300ms)
      if (elapsedTime > SWIPE_TIMEOUT) return;

      // Determinar dirección
      if (Math.abs(deltaX) > Math.abs(deltaY)) {
        // Swipe horizontal
        if (Math.abs(deltaX) > SWIPE_THRESHOLD) {
          if (deltaX > 0) {
            // Swipe hacia la derecha
            setSwipeDirection('right');
            onSwipeRight?.();
          } else {
            // Swipe hacia la izquierda
            setSwipeDirection('left');
            onSwipeLeft?.();
          }
        }
      } else {
        // Swipe vertical
        if (Math.abs(deltaY) > SWIPE_THRESHOLD) {
          if (deltaY > 0) {
            setSwipeDirection('down');
            onSwipeDown?.();
          } else {
            setSwipeDirection('up');
            onSwipeUp?.();
          }
        }
      }
    },
  });

  return { panResponder, swipeDirection };
};
// constants/gestures.ts
import { Dimensions } from 'react-native';

const { width } = Dimensions.get('window');

// Umbral mínimo para detectar swipe (20% de la pantalla)
export const SWIPE_THRESHOLD = width * 0.2;

// Tiempo máximo para considerar un gesto como swipe (en ms)
export const SWIPE_TIMEOUT = 300;
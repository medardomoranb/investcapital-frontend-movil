// constants/dimensions.ts
import { Dimensions, Platform } from 'react-native';

const { width, height } = Dimensions.get('window');

// ============================================
// DETECTAR TIPO DE DISPOSITIVO
// ============================================
export const isSmall = width < 375;
export const isMedium = width >= 375 && width < 768;
export const isLarge = width >= 768;
export const isTablet = width >= 768;
export const isPhone = width < 768;

// ============================================
// TAMAÑOS RESPONSIVE
// ============================================
export const spacing = {
  xs: isSmall ? 4 : 6,
  sm: isSmall ? 8 : 10,
  md: isSmall ? 12 : 16,
  lg: isSmall ? 16 : 20,
  xl: isSmall ? 20 : 24,
  xxl: isSmall ? 28 : 32,
};

export const fontSize = {
  xs: isSmall ? 10 : 12,
  sm: isSmall ? 12 : 14,
  md: isSmall ? 14 : 16,
  lg: isSmall ? 16 : 18,
  xl: isSmall ? 18 : 20,
  xxl: isSmall ? 22 : 24,
  xxxl: isSmall ? 28 : 32,
};

export const borderRadius = {
  sm: isSmall ? 6 : 8,
  md: isSmall ? 10 : 12,
  lg: isSmall ? 14 : 16,
  xl: isSmall ? 18 : 20,
};

export const iconSize = {
  sm: isSmall ? 16 : 20,
  md: isSmall ? 22 : 24,
  lg: isSmall ? 28 : 32,
  xl: isSmall ? 36 : 40,
};

export const buttonHeight = {
  sm: isSmall ? 36 : 40,
  md: isSmall ? 44 : 48,
  lg: isSmall ? 50 : 56,
};

export const cardWidth = {
  full: width - (isSmall ? 16 : 24),
  half: (width - (isSmall ? 24 : 32)) / 2,
  third: (width - (isSmall ? 32 : 40)) / 3,
};

// ============================================
// PROPORCIONES DE PANTALLA
// ============================================
export const screenWidth = width;
export const screenHeight = height;
export const isLandscape = width > height;
export const isPortrait = height > width;

// ============================================
// FUNCIÓN PARA TAMAÑOS RESPONSIVE
// ============================================
export const responsiveSize = (small: number, medium: number, large: number) => {
  if (isSmall) return small;
  if (isMedium) return medium;
  return large;
};

export const responsiveFont = (small: number, medium: number, large: number) => {
  if (isSmall) return small;
  if (isMedium) return medium;
  return large;
};
// components/ui/icon-symbol.tsx
import React from 'react';
import { Text, TextStyle } from 'react-native';

type IconSymbolProps = {
  name: string;
  size: number;
  color: string;
};

export function IconSymbol({ name, size, color }: IconSymbolProps) {
  // Mapeo simple de iconos
  const icons: Record<string, string> = {
    'house.fill': '🏠',
    'chart.bar.fill': '📊',
    'gear': '⚙️',
  };
  
  return (
    <Text style={{ fontSize: size, color }}>
      {icons[name] || '❓'}
    </Text>
  );
}
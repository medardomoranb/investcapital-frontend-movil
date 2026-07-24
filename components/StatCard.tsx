// components/StatCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../constants/colors';

interface StatCardProps {
  label: string;
  value: string | number;
  change?: number | null | string;
  icon?: string;
  variant?: 'primary' | 'success' | 'danger' | 'warning';
}

export const StatCard = ({ label, value, change, variant = 'primary' }: StatCardProps) => {
  const changeNumber = typeof change === 'string' ? parseFloat(change) : (change ?? 0);
  
  const getVariantColors = () => {
    switch (variant) {
      case 'success':
        return { bg: '#22c55e20', text: colors.success };
      case 'danger':
        return { bg: '#ef444420', text: colors.danger };
      case 'warning':
        return { bg: '#f59e0b20', text: colors.warning };
      default:
        return { bg: '#2563eb20', text: colors.primary.main };
    }
  };

  const colorsVariant = getVariantColors();

  return (
    <View style={[styles.card, { backgroundColor: colorsVariant.bg }]}>
      <Text style={styles.label}>{label}</Text>
      <Text style={[styles.value, { color: colorsVariant.text }]}>{value}</Text>
      {change !== undefined && change !== null && (
        <View style={styles.changeContainer}>
          <Text style={[styles.change, { color: changeNumber >= 0 ? colors.success : colors.danger }]}>
            {changeNumber >= 0 ? '↑' : '↓'} {Math.abs(changeNumber).toFixed(2)}%
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    flex: 1,
    minWidth: 80,
  },
  label: {
    fontSize: 12,
    color: colors.text.secondary,
    fontWeight: '500',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    marginTop: 4,
  },
  changeContainer: {
    marginTop: 6,
  },
  change: {
    fontSize: 12,
    fontWeight: '600',
  },
});
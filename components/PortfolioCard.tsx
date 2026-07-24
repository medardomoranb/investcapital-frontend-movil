// components/PortfolioCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../constants/colors';
import { formatearMoneda } from '../shared/utils';

interface PortfolioCardProps {
  name: string;
  value: number;
  change?: number | null | string;
  onPress?: () => void;
}

export const PortfolioCard = ({ name, value, change = 0, onPress }: PortfolioCardProps) => {
  const changeNumber = typeof change === 'string' ? parseFloat(change) : (change ?? 0);
  const isPositive = changeNumber >= 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.header}>
        <Text style={styles.name}>{name}</Text>
        <Text style={[styles.change, { color: isPositive ? colors.success : colors.danger }]}>
          {isPositive ? '+' : ''}{changeNumber.toFixed(2)}%
        </Text>
      </View>
      <Text style={styles.value}>{formatearMoneda(value)}</Text>
      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${Math.min(Math.abs(changeNumber) * 5, 100)}%`, backgroundColor: isPositive ? colors.success : colors.danger }]} />
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.background.card,
    borderRadius: 12,
    padding: 16,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  change: {
    fontSize: 14,
    fontWeight: '600',
  },
  value: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 8,
  },
  progressBar: {
    height: 4,
    backgroundColor: colors.border,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
// components/AssetCard.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../constants/colors';
import { formatearMoneda } from '../shared/utils';


interface AssetCardProps {
  symbol: string;
  name: string;
  price: number;
  change?: number | null | string;  // ✅ Permitir null, undefined o string
  onPress?: () => void;
}

export const AssetCard = ({ symbol, name, price, change = 0, onPress }: AssetCardProps) => {
  // ✅ Convertir change a número
  const changeNumber = typeof change === 'string' ? parseFloat(change) : (change ?? 0);
  const isPositive = changeNumber >= 0;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.leftContainer}>
        <View style={[styles.symbolContainer, { backgroundColor: isPositive ? colors.success + '20' : colors.danger + '20' }]}>
          <Text style={[styles.symbolText, { color: isPositive ? colors.success : colors.danger }]}>
            {symbol.substring(0, 3)}
          </Text>
        </View>
        <View style={styles.nameContainer}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.symbol}>{symbol}</Text>
        </View>
      </View>
      <View style={styles.rightContainer}>
        <Text style={styles.price}>{formatearMoneda(price)}</Text>
        <Text style={[styles.change, { color: isPositive ? colors.success : colors.danger }]}>
          {isPositive ? '+' : ''}{changeNumber.toFixed(2)}%
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: colors.background.card,
    borderRadius: 12,
    marginVertical: 4,
    borderWidth: 1,
    borderColor: colors.border,
  },
  leftContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  symbolContainer: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  symbolText: {
    fontSize: 16,
    fontWeight: '700',
  },
  nameContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  symbol: {
    fontSize: 12,
    color: colors.text.secondary,
  },
  rightContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text.primary,
  },
  change: {
    fontSize: 13,
    fontWeight: '600',
    marginTop: 2,
  },
});
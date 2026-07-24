// components/Card.tsx
import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ViewStyle } from 'react-native';
import { colors } from '../constants/colors';
import { spacing, fontSize, borderRadius, cardWidth } from '../constants/dimensions';

interface CardProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  variant?: 'default' | 'gradient' | 'success' | 'danger';
}

export const Card = ({ title, subtitle, children, onPress, style, variant = 'default' }: CardProps) => {
  const getVariantStyle = () => {
    switch (variant) {
      case 'gradient':
        return styles.gradientCard;
      case 'success':
        return styles.successCard;
      case 'danger':
        return styles.dangerCard;
      default:
        return styles.defaultCard;
    }
  };

  const Content = () => (
    <View style={[styles.card, getVariantStyle(), style]}>
      {title && <Text style={styles.title}>{title}</Text>}
      {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
      {children}
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.7}>
        <Content />
      </TouchableOpacity>
    );
  }

  return <Content />;
};

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    width: cardWidth.full,
  },
  defaultCard: {
    backgroundColor: colors.background.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
  gradientCard: {
    backgroundColor: colors.primary.main,
  },
  successCard: {
    backgroundColor: colors.success,
  },
  dangerCard: {
    backgroundColor: colors.danger,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: colors.text.secondary,
    marginBottom: 12,
  },
});
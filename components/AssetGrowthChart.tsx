// components/AssetGrowthChart.tsx
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../constants/colors';

interface AssetGrowthChartProps {
  symbol: string;
  data: number[];
  labels: string[];
  color?: string;
}

const { width } = Dimensions.get('window');

export const AssetGrowthChart = ({ symbol, data, labels, color = colors.primary.main }: AssetGrowthChartProps) => {
  const chartConfig = {
    backgroundColor: 'transparent',
    backgroundGradientFrom: 'transparent',
    backgroundGradientTo: 'transparent',
    decimalPlaces: 2,
    color: (opacity = 1) => color,
    labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
    style: { borderRadius: 8 },
    propsForDots: { r: '4', strokeWidth: '2', stroke: color },
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📈 {symbol} - Crecimiento</Text>
      <LineChart
        data={{
          labels: labels.length > 0 ? labels : ['1', '2', '3', '4', '5', '6'],
          datasets: [{ data: data.length > 0 ? data : [0, 0, 0, 0, 0, 0] }],
        }}
        width={width - 48}
        height={150}
        chartConfig={chartConfig}
        bezier
        style={styles.chart}
        formatYLabel={(value) => `$${parseFloat(value).toFixed(0)}`}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    padding: 12,
    marginVertical: 6,
    borderWidth: 1,
    borderColor: colors.border,
  },
  title: {
    fontSize: 14,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: 8,
  },
  chart: {
    borderRadius: 8,
  },
});
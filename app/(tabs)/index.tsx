// app/(tabs)/index.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  useWindowDimensions,
  TouchableOpacity,
  Alert,  // ✅ Agregar Alert
} from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { colors } from '../../constants/colors';
import { spacing, fontSize, borderRadius, screenWidth, isSmall, responsiveFont } from '../../constants/dimensions';
import { StatCard } from '../../components/StatCard';
import { PortfolioCard } from '../../components/PortfolioCard';
import { AssetCard } from '../../components/AssetCard';
import { portafoliosAPI, activosAPI, adminAPI } from '../../server/api';
import { formatearMoneda } from '../../shared/utils';

export default function DashboardScreen() {
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [portafolios, setPortafolios] = useState([]);
  const [activos, setActivos] = useState([]);
  const [resumen, setResumen] = useState({
    totalInvertido: 0,
    valorActual: 0,
    ganancia: 0,
    gananciaPorcentaje: 0,
  });

  const cargarDatos = async () => {
    try {
      const [portafoliosData, activosData] = await Promise.all([
        portafoliosAPI.listar(1),
        activosAPI.listar(),
      ]);

      setPortafolios(portafoliosData);
      setActivos(activosData);

      let totalInvertido = 0;
      let valorActual = 0;
      portafoliosData.forEach((p: any) => {
        totalInvertido += p.valor_total_invertido || 0;
        valorActual += p.valor_actual_total || 0;
      });

      const ganancia = valorActual - totalInvertido;
      setResumen({
        totalInvertido,
        valorActual,
        ganancia,
        gananciaPorcentaje: totalInvertido > 0 ? (ganancia / totalInvertido) * 100 : 0,
      });
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
      setUpdating(false);
    }
  };

  const actualizarPrecios = async () => {
    try {
      setUpdating(true);
      const response = await fetch('https://opossum-confetti-pointed.ngrok-free.dev/api/activos/actualizar-precios/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
        },
      });
      const data = await response.json();
      if (data.success) {
        await cargarDatos();
        Alert.alert('✅ Éxito', `Precios actualizados: ${data.activos_actualizados} activos`);
      }
    } catch (error) {
      console.error('Error actualizando precios:', error);
      Alert.alert('❌ Error', 'No se pudieron actualizar los precios');
    } finally {
      setUpdating(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    cargarDatos();
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary.main} />
        <Text style={styles.loadingText}>Cargando inversiones...</Text>
      </View>
    );
  }

  const chartConfig = {
    backgroundColor: colors.background.secondary,
    backgroundGradientFrom: colors.background.secondary,
    backgroundGradientTo: colors.background.secondary,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(37, 99, 235, ${opacity})`,
    labelColor: (opacity = 1) => `rgba(148, 163, 184, ${opacity})`,
    style: { borderRadius: 16 },
    propsForDots: { r: '4', strokeWidth: '2', stroke: colors.primary.main },
  };

  const chartData = {
    labels: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'],
    datasets: [{ data: [10000, 10500, 10200, 10800, 11500, resumen.valorActual || 10000] }],
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary.main]} />}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.headerTitle}>Bienvenido de vuelta 👋</Text>
            <Text style={styles.headerSubtitle}>Así están tus inversiones hoy</Text>
          </View>
          <TouchableOpacity
            style={[styles.updateButton, updating && styles.updateButtonDisabled]}
            onPress={actualizarPrecios}
            disabled={updating}
          >
            <Text style={styles.updateButtonText}>
              {updating ? '⏳' : '🔄'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.statsGrid}>
        <StatCard
          label="Total Invertido"
          value={formatearMoneda(resumen.totalInvertido)}
          variant="primary"
        />
        <StatCard
          label="Valor Actual"
          value={formatearMoneda(resumen.valorActual)}
          variant="success"
        />
        <StatCard
          label="Ganancia/Pérdida"
          value={formatearMoneda(resumen.ganancia)}
          change={resumen.gananciaPorcentaje}
          variant={resumen.ganancia >= 0 ? 'success' : 'danger'}
        />
      </View>

      {resumen.totalInvertido > 0 && (
        <View style={styles.chartContainer}>
          <Text style={styles.chartTitle}>📈 Evolución del Portafolio</Text>
          <LineChart
            data={chartData}
            width={width - spacing.lg * 2}
            height={isSmall ? 160 : 200}
            chartConfig={chartConfig}
            bezier
            style={styles.chart}
            formatYLabel={(value) => formatearMoneda(parseFloat(value))}
          />
        </View>
      )}

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>💼 Mis Portafolios</Text>
        {portafolios.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No tienes portafolios aún</Text>
          </View>
        ) : (
          portafolios.map((p: any) => (
            <PortfolioCard
              key={p.id}
              name={p.nombre}
              value={p.valor_actual_total || 0}
              change={p.rendimiento_porcentual || 0}
            />
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>📊 Activos Destacados</Text>
        {activos.slice(0, 5).map((a: any) => (
          <AssetCard
            key={a.id}
            symbol={a.codigo}
            name={a.nombre}
            price={a.precio_actual}
            change={a.variacion_diaria || 0}
          />
        ))}
      </View>

      <View style={{ height: spacing.xl }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  contentContainer: {
    paddingBottom: spacing.xl,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.background.primary,
    padding: spacing.lg,
  },
  loadingText: {
    marginTop: spacing.sm,
    color: colors.text.secondary,
    fontSize: fontSize.md,
  },
  header: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.xl,
    paddingBottom: spacing.sm,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: responsiveFont(22, 26, 32),
    fontWeight: '700',
    color: colors.text.primary,
  },
  headerSubtitle: {
    fontSize: fontSize.md,
    color: colors.text.secondary,
    marginTop: 4,
  },
  updateButton: {
    backgroundColor: colors.primary.main,
    padding: spacing.sm,
    borderRadius: borderRadius.md,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  updateButtonDisabled: {
    opacity: 0.6,
  },
  updateButtonText: {
    fontSize: 20,
    color: '#fff',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: spacing.sm,
    gap: spacing.xs,
  },
  chartContainer: {
    marginHorizontal: spacing.md,
    marginTop: spacing.md,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.lg,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chartTitle: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  chart: {
    borderRadius: borderRadius.md,
  },
  section: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.lg,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: spacing.lg,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
  },
});
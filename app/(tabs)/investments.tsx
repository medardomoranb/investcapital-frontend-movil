// app/(tabs)/investments.tsx
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  RefreshControl,
  ActivityIndicator,
  TextInput,
  Modal,
  TouchableOpacity,
  Alert,
  useWindowDimensions,
} from 'react-native';
import { colors } from '../../constants/colors';
import { spacing, fontSize, borderRadius, screenWidth, isSmall, responsiveFont } from '../../constants/dimensions';
import { AssetCard } from '../../components/AssetCard';
import { AssetGrowthChart } from '../../components/AssetGrowthChart';
import { activosAPI, transaccionesAPI, portafoliosAPI } from '../../server/api';
import { formatearMoneda } from '../../shared/utils';

export default function InvestmentsScreen() {
  const { width } = useWindowDimensions();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [activos, setActivos] = useState([]);
  const [filteredActivos, setFilteredActivos] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [portafolios, setPortafolios] = useState([]);
  const [selectedPortafolio, setSelectedPortafolio] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [cantidad, setCantidad] = useState('');
  const [montoTotal, setMontoTotal] = useState(0);
  const [comprando, setComprando] = useState(false);

  const cargarDatos = async () => {
    try {
      const [activosData, portafoliosData] = await Promise.all([
        activosAPI.listar(),
        portafoliosAPI.listar(1),
      ]);
      setActivos(activosData);
      setFilteredActivos(activosData);
      setPortafolios(portafoliosData);
      if (portafoliosData.length > 0) {
        setSelectedPortafolio(portafoliosData[0].id);
      }
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    const filtered = activos.filter((a: any) =>
      a.nombre.toLowerCase().includes(text.toLowerCase()) ||
      a.codigo.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredActivos(filtered);
  };

  const onRefresh = () => {
    setRefreshing(true);
    cargarDatos();
  };

  const openBuyModal = (asset: any) => {
    if (portafolios.length === 0) {
      Alert.alert('⚠️ Sin portafolios', 'Crea un portafolio primero desde la web');
      return;
    }
    setSelectedAsset(asset);
    setCantidad('');
    setMontoTotal(0);
    setModalVisible(true);
  };

  const handleCantidadChange = (text: string) => {
    const value = parseFloat(text) || 0;
    setCantidad(text);
    if (selectedAsset) {
      setMontoTotal(value * selectedAsset.precio_actual);
    }
  };

  const confirmCompra = async () => {
    const cantidadNum = parseFloat(cantidad);
    if (!cantidadNum || cantidadNum <= 0) {
      Alert.alert('Error', 'Ingresa una cantidad válida');
      return;
    }
    if (!selectedPortafolio) {
      Alert.alert('Error', 'Selecciona un portafolio');
      return;
    }

    setComprando(true);
    try {
      const result = await transaccionesAPI.comprar(
        parseInt(selectedPortafolio),
        selectedAsset.id,
        1,
        cantidadNum
      );
      if (result.id) {
        Alert.alert('✅ Éxito', `Compra de ${cantidadNum} ${selectedAsset.codigo} realizada`);
        setModalVisible(false);
        onRefresh();
      } else {
        Alert.alert('❌ Error', result.error || 'No se pudo realizar la compra');
      }
    } catch (error) {
      Alert.alert('❌ Error', 'Error de conexión');
    } finally {
      setComprando(false);
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const historial = item.precios_historicos || [100, 105, 102, 108, 115, 110];
    const labels = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun'];
    const chartColor = item.variacion_diaria >= 0 ? colors.success : colors.danger;

    return (
      <View style={styles.assetContainer}>
        <AssetCard
          symbol={item.codigo}
          name={item.nombre}
          price={item.precio_actual}
          change={item.variacion_diaria || 0}
          onPress={() => openBuyModal(item)}
        />
        <AssetGrowthChart
          symbol={item.codigo}
          data={historial}
          labels={labels}
          color={chartColor}
        />
      </View>
    );
  };

  useEffect(() => {
    cargarDatos();
  }, []);

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={colors.primary.main} />
        <Text style={styles.loadingText}>Cargando activos...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📈 Mercado</Text>
        <Text style={styles.headerSubtitle}>Explora y compra activos</Text>
      </View>

      <View style={styles.searchContainer}>
        <TextInput
          style={styles.searchInput}
          placeholder="Buscar activo..."
          placeholderTextColor={colors.text.muted}
          value={searchQuery}
          onChangeText={handleSearch}
        />
      </View>

      <FlatList
        data={filteredActivos}
        keyExtractor={(item: any) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary.main]} />}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No se encontraron activos</Text>
          </View>
        }
      />

      {/* Modal de compra */}
      <Modal animationType="slide" transparent visible={modalVisible} onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { width: width - spacing.lg * 2 }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>🛒 Comprar {selectedAsset?.codigo}</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Text style={styles.modalClose}>✕</Text>
              </TouchableOpacity>
            </View>

            {selectedAsset && (
              <>
                <View style={styles.assetInfo}>
                  <Text style={styles.assetName}>{selectedAsset.nombre}</Text>
                  <Text style={styles.assetPrice}>
                    Precio: {formatearMoneda(selectedAsset.precio_actual)}
                  </Text>
                  <Text style={[styles.assetChange, { color: selectedAsset.variacion_diaria >= 0 ? colors.success : colors.danger }]}>
                    Variación: {selectedAsset.variacion_diaria >= 0 ? '+' : ''}{selectedAsset.variacion_diaria}%
                  </Text>
                </View>

                {portafolios.length > 0 && (
                  <View style={styles.selectContainer}>
                    <Text style={styles.selectLabel}>Portafolio</Text>
                    <View style={styles.selectWrapper}>
                      {portafolios.map((p: any) => (
                        <TouchableOpacity
                          key={p.id}
                          style={[
                            styles.selectOption,
                            selectedPortafolio === p.id && styles.selectOptionActive,
                          ]}
                          onPress={() => setSelectedPortafolio(p.id)}
                        >
                          <Text style={[
                            styles.selectOptionText,
                            selectedPortafolio === p.id && styles.selectOptionTextActive,
                          ]}>
                            {p.nombre}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    </View>
                  </View>
                )}

                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Cantidad</Text>
                  <TextInput
                    style={styles.input}
                    placeholder="0"
                    placeholderTextColor={colors.text.muted}
                    keyboardType="numeric"
                    value={cantidad}
                    onChangeText={handleCantidadChange}
                  />
                </View>

                <View style={styles.totalContainer}>
                  <Text style={styles.totalLabel}>Monto Total</Text>
                  <Text style={styles.totalValue}>{formatearMoneda(montoTotal)}</Text>
                </View>

                <TouchableOpacity
                  style={[styles.buyButton, comprando && styles.buyButtonDisabled]}
                  onPress={confirmCompra}
                  disabled={comprando}
                >
                  <Text style={styles.buyButtonText}>
                    {comprando ? 'Procesando...' : 'Confirmar Compra'}
                  </Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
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
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  searchInput: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: isSmall ? spacing.sm : spacing.md,
    color: colors.text.primary,
    fontSize: fontSize.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  listContent: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.xl,
  },
  assetContainer: {
    marginBottom: spacing.md,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: spacing.xl,
  },
  emptyText: {
    color: colors.text.secondary,
    fontSize: fontSize.md,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: spacing.md,
  },
  modalContent: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    padding: spacing.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  modalTitle: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.text.primary,
  },
  modalClose: {
    fontSize: fontSize.xl,
    color: colors.text.secondary,
    fontWeight: '600',
  },
  assetInfo: {
    marginBottom: spacing.md,
    padding: spacing.md,
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
  },
  assetName: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.text.primary,
  },
  assetPrice: {
    fontSize: fontSize.sm,
    color: colors.text.secondary,
    marginTop: 4,
  },
  assetChange: {
    fontSize: fontSize.sm,
    fontWeight: '500',
    marginTop: 2,
  },
  selectContainer: {
    marginBottom: spacing.md,
  },
  selectLabel: {
    fontSize: fontSize.sm,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  selectWrapper: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  selectOption: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    backgroundColor: colors.background.primary,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selectOptionActive: {
    backgroundColor: colors.primary.main,
    borderColor: colors.primary.main,
  },
  selectOptionText: {
    color: colors.text.primary,
    fontSize: fontSize.sm,
  },
  selectOptionTextActive: {
    color: '#fff',
  },
  inputContainer: {
    marginBottom: spacing.md,
  },
  inputLabel: {
    fontSize: fontSize.sm,
    color: colors.text.secondary,
    marginBottom: 4,
  },
  input: {
    backgroundColor: colors.background.primary,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.md,
    paddingVertical: isSmall ? spacing.sm : spacing.md,
    color: colors.text.primary,
    fontSize: fontSize.lg,
    borderWidth: 1,
    borderColor: colors.border,
  },
  totalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  totalLabel: {
    fontSize: fontSize.md,
    color: colors.text.secondary,
  },
  totalValue: {
    fontSize: fontSize.lg,
    fontWeight: '700',
    color: colors.primary.main,
  },
  buyButton: {
    backgroundColor: colors.primary.main,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    alignItems: 'center',
    marginTop: spacing.xs,
  },
  buyButtonDisabled: {
    opacity: 0.6,
  },
  buyButtonText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: '#fff',
  },
});
// app/(tabs)/settings.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Switch,
  Alert,
  useWindowDimensions,
  Image,
} from 'react-native';
import { colors } from '../../constants/colors';
import { spacing, fontSize, borderRadius, responsiveFont, isSmall } from '../../constants/dimensions';

export default function SettingsScreen() {
  const { width } = useWindowDimensions();
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  const handleLogout = () => {
    Alert.alert(
      'Cerrar sesión',
      '¿Estás seguro de que quieres cerrar sesión?',
      [
        { text: 'Cancelar', style: 'cancel' },
        { 
          text: 'Cerrar sesión', 
          style: 'destructive', 
          onPress: () => {
            // Limpiar sesión y redirigir al login
            Alert.alert('✅ Sesión cerrada', 'Has cerrado sesión correctamente');
          }
        },
      ]
    );
  };

  const handle2FA = () => {
    Alert.alert('🔐 2FA', 'Configuración de autenticación de dos pasos');
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>⚙️ Configuración</Text>
        <Text style={styles.headerSubtitle}>Personaliza tu experiencia</Text>
      </View>

      {/* Perfil */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>👤 Perfil</Text>
        <TouchableOpacity style={styles.menuItem} onPress={() => {}}>
          <Text style={styles.menuText}>Editar perfil</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.menuItem} onPress={handle2FA}>
          <Text style={styles.menuText}>🔐 Autenticación de dos pasos</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Preferencias */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔔 Preferencias</Text>
        <View style={styles.switchItem}>
          <Text style={styles.menuText}>Notificaciones</Text>
          <Switch
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
            trackColor={{ false: colors.border, true: colors.primary.main }}
          />
        </View>
        <View style={styles.switchItem}>
          <Text style={styles.menuText}>Biometría (Huella / Face ID)</Text>
          <Switch
            value={biometricEnabled}
            onValueChange={setBiometricEnabled}
            trackColor={{ false: colors.border, true: colors.primary.main }}
          />
        </View>
      </View>

      {/* Seguridad */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🔒 Seguridad</Text>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Cambiar contraseña</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* Acerca de */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ℹ️ Acerca de</Text>
        <View style={styles.menuItem}>
          <Text style={styles.menuText}>Versión</Text>
          <Text style={styles.versionText}>1.0.0</Text>
        </View>
        <TouchableOpacity style={styles.menuItem}>
          <Text style={styles.menuText}>Términos y condiciones</Text>
          <Text style={styles.menuArrow}>›</Text>
        </TouchableOpacity>
      </View>

      {/* ✅ Cerrar sesión con icono */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Text style={styles.logoutText}>🚪 Cerrar sesión</Text>
      </TouchableOpacity>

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
  section: {
    paddingHorizontal: spacing.md,
    marginTop: spacing.lg,
  },
  sectionTitle: {
    fontSize: fontSize.sm,
    fontWeight: '600',
    color: colors.text.secondary,
    marginBottom: spacing.xs,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuText: {
    fontSize: fontSize.md,
    color: colors.text.primary,
  },
  menuArrow: {
    fontSize: fontSize.lg,
    color: colors.text.secondary,
  },
  switchItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    marginBottom: 2,
    borderWidth: 1,
    borderColor: colors.border,
  },
  versionText: {
    fontSize: fontSize.md,
    color: colors.text.secondary,
  },
  logoutButton: {
    marginHorizontal: spacing.md,
    marginTop: spacing.xl,
    paddingVertical: spacing.md,
    backgroundColor: colors.danger + '20',
    borderRadius: borderRadius.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.danger + '40',
  },
  logoutText: {
    fontSize: fontSize.md,
    fontWeight: '600',
    color: colors.danger,
  },
});
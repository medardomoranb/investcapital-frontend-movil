import { ScrollView, Text, View, Pressable, Switch } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { MaterialIcons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";
import { useColorScheme } from "@/hooks/use-color-scheme";

/**
 * Settings Screen - App Configuration
 *
 * Allows users to customize app preferences and settings.
 */

export default function SettingsScreen() {
  const colors = useColors();
  const colorScheme = useColorScheme();
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");
  const [currency, setCurrency] = useState("USD");

  const currencies = ["USD", "EUR", "MXN", "ARS"];

  const SettingRow = ({
    icon,
    label,
    value,
    onPress,
  }: {
    icon: string;
    label: string;
    value?: string;
    onPress?: () => void;
  }) => (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View className="flex-row items-center justify-between py-4 px-4 border-b border-border">
        <View className="flex-row items-center gap-3 flex-1">
          <View className="bg-primary/20 rounded-lg p-2">
            <MaterialIcons name={icon as any} size={20} color={colors.primary} />
          </View>
          <Text className="text-base font-medium text-foreground">{label}</Text>
        </View>
        {value && (
          <Text className="text-sm text-muted font-medium">{value}</Text>
        )}
        {!value && (
          <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
        )}
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-6">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View className="mb-6">
          <Text className="text-3xl font-bold text-foreground">
            Configuración
          </Text>
        </View>

        {/* Appearance Section */}
        <View className="mb-6">
          <Text className="text-sm font-bold text-primary mb-3 uppercase">
            Apariencia
          </Text>
          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <View className="flex-row items-center justify-between py-4 px-4 border-b border-border">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="bg-primary/20 rounded-lg p-2">
                  <MaterialIcons name="brightness-4" size={20} color={colors.primary} />
                </View>
                <Text className="text-base font-medium text-foreground">
                  Modo Oscuro
                </Text>
              </View>
              <Switch
                value={darkMode}
                onValueChange={setDarkMode}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={darkMode ? colors.primary : colors.muted}
              />
            </View>

            <View className="flex-row items-center justify-between py-4 px-4">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="bg-primary/20 rounded-lg p-2">
                  <MaterialIcons name="currency-exchange" size={20} color={colors.primary} />
                </View>
                <Text className="text-base font-medium text-foreground">
                  Moneda
                </Text>
              </View>
              <Pressable
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View className="flex-row items-center gap-2">
                  <Text className="text-sm text-primary font-bold">
                    {currency}
                  </Text>
                  <MaterialIcons name="chevron-right" size={20} color={colors.primary} />
                </View>
              </Pressable>
            </View>
          </View>
        </View>

        {/* Notifications Section */}
        <View className="mb-6">
          <Text className="text-sm font-bold text-primary mb-3 uppercase">
            Notificaciones
          </Text>
          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <View className="flex-row items-center justify-between py-4 px-4 border-b border-border">
              <View className="flex-row items-center gap-3 flex-1">
                <View className="bg-primary/20 rounded-lg p-2">
                  <MaterialIcons name="notifications" size={20} color={colors.primary} />
                </View>
                <Text className="text-base font-medium text-foreground">
                  Notificaciones Push
                </Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={notifications ? colors.primary : colors.muted}
              />
            </View>

            <SettingRow
              icon="alert-circle"
              label="Alertas de Precio"
              value="Activadas"
            />
            <SettingRow
              icon="trending-up"
              label="Reportes Diarios"
              value="Activados"
            />
          </View>
        </View>

        {/* Account Section */}
        <View className="mb-6">
          <Text className="text-sm font-bold text-primary mb-3 uppercase">
            Cuenta
          </Text>
          <View className="bg-surface rounded-2xl border border-border overflow-hidden">
            <SettingRow icon="person" label="Perfil" />
            <SettingRow icon="security" label="Seguridad" />
            <SettingRow icon="privacy-tip" label="Privacidad" />
          </View>
        </View>

        {/* About Section */}
        <View className="mb-6">
          <Text className="text-sm font-bold text-primary mb-3 uppercase">
            Acerca de
          </Text>
          <View className="bg-surface rounded-2xl border border-border overflow-hidden p-4">
            <View className="mb-4">
              <Text className="text-sm text-muted mb-1">Versión</Text>
              <Text className="text-base font-semibold text-foreground">
                1.0.0
              </Text>
            </View>
            <View className="mb-4">
              <Text className="text-sm text-muted mb-1">Desarrollado por</Text>
              <Text className="text-base font-semibold text-foreground">
                Inversiones App
              </Text>
            </View>
            <View>
              <Text className="text-xs text-muted leading-relaxed">
                Una aplicación moderna para gestionar tus inversiones de forma
                simple y profesional.
              </Text>
            </View>
          </View>
        </View>

        {/* Logout Button */}
        <Pressable
          style={({ pressed }) => [{ opacity: pressed ? 0.8 : 1 }]}
        >
          <View className="bg-error/10 rounded-2xl py-4 px-4 border border-error/30 mb-8">
            <Text className="text-center text-error font-bold text-base">
              Cerrar Sesión
            </Text>
          </View>
        </Pressable>
      </ScrollView>
    </ScreenContainer>
  );
}

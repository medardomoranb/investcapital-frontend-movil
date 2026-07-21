import { ScrollView, Text, View, TouchableOpacity, Pressable } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { MaterialIcons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";

/**
 * Investment Dashboard - Home Screen
 *
 * Displays the user's investment portfolio overview with:
 * - Total invested amount
 * - Number of active investments
 * - Overall portfolio performance
 * - Recent activity summary
 */
export default function HomeScreen() {
  const colors = useColors();
  const [refreshing, setRefreshing] = useState(false);

  // Mock data - replace with real data from state/API
  const portfolioData = {
    totalInvested: 45250.50,
    investmentCount: 12,
    performancePercent: 8.5,
    performanceAmount: 3621.75,
    recentInvestments: [
      { id: 1, name: "Apple Inc.", symbol: "AAPL", value: 5200, change: 2.5 },
      { id: 2, name: "Tesla Inc.", symbol: "TSLA", value: 8900, change: -1.2 },
      { id: 3, name: "Microsoft Corp.", symbol: "MSFT", value: 6500, change: 4.1 },
    ],
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  return (
    <ScreenContainer className="p-6">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-1 gap-6">
          {/* Header with Title and Refresh */}
          <View className="flex-row justify-between items-center">
            <Text className="text-3xl font-bold text-foreground">Portafolio</Text>
            <Pressable
              onPress={handleRefresh}
              style={({ pressed }) => [
                { opacity: pressed ? 0.6 : 1 },
              ]}
            >
              <MaterialIcons name="refresh" size={24} color={colors.primary} />
            </Pressable>
          </View>

          {/* Total Invested Card - Main Focus */}
          <View className="bg-surface rounded-3xl p-8 border border-border">
            <Text className="text-sm text-muted font-medium mb-2">
              INVERSIÓN TOTAL
            </Text>
            <Text className="text-5xl font-bold text-foreground mb-4">
              ${portfolioData.totalInvested.toLocaleString("es-ES", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </Text>
            <View className="flex-row items-center gap-2">
              <MaterialIcons
                name={portfolioData.performancePercent >= 0 ? "trending-up" : "trending-down"}
                size={20}
                color={portfolioData.performancePercent >= 0 ? colors.success : colors.error}
              />
              <Text
                className={`text-lg font-semibold ${
                  portfolioData.performancePercent >= 0
                    ? "text-success"
                    : "text-error"
                }`}
              >
                {portfolioData.performancePercent >= 0 ? "+" : ""}
                {portfolioData.performancePercent}%
              </Text>
              <Text className="text-sm text-muted">
                (${portfolioData.performanceAmount.toFixed(2)})
              </Text>
            </View>
          </View>

          {/* Quick Stats - Two Column Grid */}
          <View className="flex-row gap-4">
            {/* Investment Count Card */}
            <View className="flex-1 bg-surface rounded-2xl p-6 border border-border">
              <View className="flex-row items-center gap-3 mb-3">
                <View className="bg-primary/20 rounded-lg p-2">
                  <MaterialIcons name="account-balance" size={20} color={colors.primary} />
                </View>
                <Text className="text-xs text-muted font-medium">INVERSIONES</Text>
              </View>
              <Text className="text-3xl font-bold text-foreground">
                {portfolioData.investmentCount}
              </Text>
              <Text className="text-xs text-muted mt-2">activas</Text>
            </View>

            {/* Performance Card */}
            <View className="flex-1 bg-surface rounded-2xl p-6 border border-border">
              <View className="flex-row items-center gap-3 mb-3">
                <View className="bg-success/20 rounded-lg p-2">
                  <MaterialIcons name="show-chart" size={20} color={colors.success} />
                </View>
                <Text className="text-xs text-muted font-medium">RENDIMIENTO</Text>
              </View>
              <Text className="text-3xl font-bold text-success">
                +{portfolioData.performancePercent}%
              </Text>
              <Text className="text-xs text-muted mt-2">este mes</Text>
            </View>
          </View>

          {/* Recent Investments Section */}
          <View>
            <View className="flex-row justify-between items-center mb-4">
              <Text className="text-lg font-bold text-foreground">
                Inversiones Recientes
              </Text>
              <TouchableOpacity>
                <Text className="text-sm text-primary font-semibold">Ver todo</Text>
              </TouchableOpacity>
            </View>

            {/* Investment List Items */}
            <View className="gap-3">
              {portfolioData.recentInvestments.map((investment) => (
                <Pressable
                  key={investment.id}
                  style={({ pressed }) => [
                    { opacity: pressed ? 0.7 : 1 },
                  ]}
                >
                  <View className="bg-surface rounded-2xl p-4 border border-border flex-row justify-between items-center">
                    <View className="flex-1">
                      <Text className="text-base font-semibold text-foreground">
                        {investment.name}
                      </Text>
                      <Text className="text-xs text-muted mt-1">
                        {investment.symbol}
                      </Text>
                    </View>
                    <View className="items-end">
                      <Text className="text-base font-bold text-foreground">
                        ${investment.value.toLocaleString("es-ES")}
                      </Text>
                      <Text
                        className={`text-sm font-semibold mt-1 ${
                          investment.change >= 0
                            ? "text-success"
                            : "text-error"
                        }`}
                      >
                        {investment.change >= 0 ? "+" : ""}
                        {investment.change}%
                      </Text>
                    </View>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Action Button */}
          <TouchableOpacity className="bg-primary rounded-2xl py-4 mt-4 active:opacity-80">
            <Text className="text-center text-background font-bold text-lg">
              Agregar Inversión
            </Text>
          </TouchableOpacity>

          {/* Bottom Spacing */}
          <View className="h-8" />
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

import { ScrollView, Text, View, Pressable, FlatList } from "react-native";
import { useState } from "react";
import { ScreenContainer } from "@/components/screen-container";
import { MaterialIcons } from "@expo/vector-icons";
import { useColors } from "@/hooks/use-colors";

/**
 * Investments Screen - Detailed List View
 *
 * Displays all user investments with detailed metrics and performance data.
 */

interface Investment {
  id: string;
  name: string;
  symbol: string;
  value: number;
  investedAmount: number;
  change: number;
  changeAmount: number;
  category: string;
}

export default function InvestmentsScreen() {
  const colors = useColors();
  const [selectedFilter, setSelectedFilter] = useState("all");

  // Mock data - replace with real data from state/API
  const investments: Investment[] = [
    {
      id: "1",
      name: "Apple Inc.",
      symbol: "AAPL",
      value: 5200,
      investedAmount: 5000,
      change: 4.0,
      changeAmount: 200,
      category: "Tech",
    },
    {
      id: "2",
      name: "Tesla Inc.",
      symbol: "TSLA",
      value: 8900,
      investedAmount: 9000,
      change: -1.1,
      changeAmount: -100,
      category: "Auto",
    },
    {
      id: "3",
      name: "Microsoft Corp.",
      symbol: "MSFT",
      value: 6500,
      investedAmount: 6250,
      change: 4.0,
      changeAmount: 250,
      category: "Tech",
    },
    {
      id: "4",
      name: "Amazon.com Inc.",
      symbol: "AMZN",
      value: 7200,
      investedAmount: 7000,
      change: 2.9,
      changeAmount: 200,
      category: "Tech",
    },
    {
      id: "5",
      name: "Berkshire Hathaway",
      symbol: "BRK.B",
      value: 4100,
      investedAmount: 4000,
      change: 2.5,
      changeAmount: 100,
      category: "Finance",
    },
    {
      id: "6",
      name: "Meta Platforms",
      symbol: "META",
      value: 3250,
      investedAmount: 3500,
      change: -7.1,
      changeAmount: -250,
      category: "Tech",
    },
  ];

  const filters = ["all", "Tech", "Auto", "Finance"];
  const filteredInvestments =
    selectedFilter === "all"
      ? investments
      : investments.filter((inv) => inv.category === selectedFilter);

  const renderInvestmentItem = ({ item }: { item: Investment }) => (
    <Pressable
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View className="bg-surface rounded-2xl p-4 mb-3 border border-border">
        {/* Header Row */}
        <View className="flex-row justify-between items-start mb-3">
          <View className="flex-1">
            <Text className="text-base font-bold text-foreground">
              {item.name}
            </Text>
            <Text className="text-xs text-muted mt-1">{item.symbol}</Text>
          </View>
          <View className="items-end">
            <Text className="text-base font-bold text-foreground">
              ${item.value.toLocaleString("es-ES")}
            </Text>
            <Text className="text-xs text-muted mt-1">
              Invertido: ${item.investedAmount.toLocaleString("es-ES")}
            </Text>
          </View>
        </View>

        {/* Performance Row */}
        <View className="flex-row justify-between items-center pt-3 border-t border-border">
          <View className="flex-row items-center gap-2 flex-1">
            <MaterialIcons
              name={item.change >= 0 ? "trending-up" : "trending-down"}
              size={16}
              color={item.change >= 0 ? colors.success : colors.error}
            />
            <Text
              className={`font-semibold text-sm ${
                item.change >= 0 ? "text-success" : "text-error"
              }`}
            >
              {item.change >= 0 ? "+" : ""}
              {item.change}%
            </Text>
            <Text className="text-xs text-muted">
              ({item.change >= 0 ? "+" : ""}${item.changeAmount.toFixed(2)})
            </Text>
          </View>
          <Pressable>
            <MaterialIcons name="more-vert" size={20} color={colors.muted} />
          </Pressable>
        </View>
      </View>
    </Pressable>
  );

  return (
    <ScreenContainer className="p-6">
      {/* Header */}
      <View className="mb-6">
        <Text className="text-3xl font-bold text-foreground mb-2">
          Inversiones
        </Text>
        <Text className="text-sm text-muted">
          {filteredInvestments.length} inversiones activas
        </Text>
      </View>

      {/* Filter Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-6"
        contentContainerStyle={{ gap: 8 }}
      >
        {filters.map((filter) => (
          <Pressable
            key={filter}
            onPress={() => setSelectedFilter(filter)}
            style={({ pressed }) => [
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View
              className={`px-4 py-2 rounded-full border ${
                selectedFilter === filter
                  ? "bg-primary border-primary"
                  : "bg-surface border-border"
              }`}
            >
              <Text
                className={`text-sm font-semibold capitalize ${
                  selectedFilter === filter
                    ? "text-background"
                    : "text-foreground"
                }`}
              >
                {filter === "all" ? "Todas" : filter}
              </Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>

      {/* Investments List */}
      <FlatList
        data={filteredInvestments}
        renderItem={renderInvestmentItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false}
        contentContainerStyle={{ paddingBottom: 80 }}
      />
    </ScreenContainer>
  );
}

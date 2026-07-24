// app/(tabs)/_layout.tsx
import { Tabs, useRouter, usePathname } from 'expo-router';
import React, { useRef } from 'react';
import { Text, View, useWindowDimensions, PanResponder } from 'react-native';
import { colors } from '../../constants/colors';
import { iconSize, isSmall } from '../../constants/dimensions';

const TabIcon = ({ name, color, focused }: { name: string; color: string; focused: boolean }) => {
  const icons: Record<string, string> = {
    'home': '🏠',
    'investments': '📈',
    'settings': '⚙️',
  };

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: iconSize.md, color }}>
        {icons[name] || '❓'}
      </Text>
      {focused && (
        <View style={{
          width: 20,
          height: 3,
          borderRadius: 2,
          backgroundColor: color,
          marginTop: 2,
        }} />
      )}
    </View>
  );
};

export default function TabLayout() {
  const router = useRouter();
  const pathname = usePathname();
  const { width } = useWindowDimensions();
  const isSmallScreen = width < 375;

  // Mapeo de rutas a índices
  const routeMap: Record<string, number> = {
    '/': 0,           // Inicio
    '/investments': 1, // Mercado
    '/settings': 2,   // Configuración
  };

  const routes = ['/', '/investments', '/settings'];

  // PanResponder para gestos estables
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        return Math.abs(gestureState.dx) > 20 && Math.abs(gestureState.dy) < 50;
      },
      onPanResponderRelease: (_, gestureState) => {
        const { dx } = gestureState;
        const currentIndex = routeMap[pathname] ?? 0;
        
        if (dx < -50) {
          // Swipe izquierda → siguiente pantalla
          const nextIndex = Math.min(currentIndex + 1, routes.length - 1);
          if (nextIndex !== currentIndex) {
            router.push(routes[nextIndex]);
          }
        } else if (dx > 50) {
          // Swipe derecha → pantalla anterior
          const prevIndex = Math.max(currentIndex - 1, 0);
          if (prevIndex !== currentIndex) {
            router.push(routes[prevIndex]);
          }
        }
      },
    })
  ).current;

  return (
    <View style={{ flex: 1 }} {...panResponder.panHandlers}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: colors.background.secondary,
            borderTopColor: colors.border,
            borderTopWidth: 1,
            height: isSmallScreen ? 56 : 64,
            paddingBottom: isSmallScreen ? 4 : 8,
            paddingTop: isSmallScreen ? 4 : 6,
          },
          tabBarActiveTintColor: colors.primary.main,
          tabBarInactiveTintColor: colors.text.secondary,
          tabBarLabelStyle: {
            fontSize: isSmallScreen ? 10 : 12,
            fontWeight: '500',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Inicio',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="home" color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="investments"
          options={{
            title: 'Mercado',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="investments" color={color} focused={focused} />
            ),
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Configuración',
            tabBarIcon: ({ color, focused }) => (
              <TabIcon name="settings" color={color} focused={focused} />
            ),
          }}
        />
      </Tabs>
    </View>
  );
}
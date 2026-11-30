import Ionicons from '@expo/vector-icons/Ionicons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF3E95',
        tabBarInactiveTintColor: '#86808F',
        tabBarLabelStyle: { fontSize: 10, fontWeight: '700' },
        tabBarStyle: {
          backgroundColor: '#101018',
          borderTopColor: '#292430',
        },
        sceneStyle: { backgroundColor: '#07070D' },
      }}
    >
      <Tabs.Screen
        name="map"
        options={{
          title: 'Mapa',
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color as string} name="map-outline" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="checklist"
        options={{
          title: 'Dados',
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color as string} name="stats-chart-outline" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="missions"
        options={{
          title: 'Missões',
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color as string} name="flag-outline" size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Hub',
          tabBarIcon: ({ color, size }) => (
            <Ionicons color={color as string} name="person-outline" size={size} />
          ),
        }}
      />
    </Tabs>
  );
}

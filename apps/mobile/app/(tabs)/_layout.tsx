import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: '#F4B942',
      tabBarInactiveTintColor: '#7C8797',
      tabBarStyle: { backgroundColor: '#0D121A', borderTopColor: '#202A38' },
      sceneStyle: { backgroundColor: '#080B10' },
    }}>
      <Tabs.Screen name="map" options={{ title: 'Mapa' }} />
      <Tabs.Screen name="checklist" options={{ title: 'Progresso' }} />
      <Tabs.Screen name="profile" options={{ title: 'Perfil' }} />
    </Tabs>
  );
}

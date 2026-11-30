import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

const groups = [
  {
    label: 'Colecionáveis',
    detail: '0 de 299 locais encontrados',
    icon: 'diamond-outline',
    color: '#FF3E95',
    filter: 'collectibles',
  },
  {
    label: 'Atividades',
    detail: '0 de 440 atividades visitadas',
    icon: 'bicycle-outline',
    color: '#6CC8EA',
    filter: 'activities',
  },
  {
    label: 'Veículos',
    detail: '0 de 169 veículos salvos',
    icon: 'car-sport-outline',
    color: '#C69CFF',
    filter: 'vehicles',
  },
  {
    label: 'Assaltos',
    detail: '0 de 35 oportunidades marcadas',
    icon: 'cash-outline',
    color: '#FF9C7B',
    filter: 'heists',
  },
];

export default function ChecklistScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-canvas flex-1">
      <ScrollView contentContainerClassName="px-4 pb-8 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-3xl font-black tracking-[-0.6px] text-white">Seu progresso</Text>
        <Text className="text-muted mt-2 text-[15px] leading-5">
          Acompanhe o que já entrou no seu radar de Leonida.
        </Text>

        <View className="bg-surface mt-7 overflow-hidden rounded-2xl">
          <View className="p-5">
            <View className="flex-row items-center justify-between">
              <View>
                <Text className="text-base font-bold text-white">Exploração geral</Text>
                <Text className="mt-1 text-sm text-slate-400">
                  Comece pelo mapa e marque seus achados.
                </Text>
              </View>
              <Ionicons color="#FF3E95" name="compass-outline" size={26} />
            </View>
            <View className="mt-5 h-2 overflow-hidden rounded-full bg-[#293746]">
              <View className="bg-accent h-full w-0 rounded-full" />
            </View>
            <View className="mt-3 flex-row justify-between">
              <Text className="text-accent text-xs font-semibold">0% concluído</Text>
              <Text className="text-xs text-slate-400">0 lugares</Text>
            </View>
          </View>
        </View>

        <Text className="mb-3 mt-8 text-sm font-bold text-white">Por categoria</Text>
        <View className="gap-2">
          {groups.map((group) => (
            <Pressable
              accessibilityLabel={`Abrir ${group.label} no mapa`}
              className="bg-surface min-h-[76px] flex-row items-center rounded-2xl px-4"
              key={group.label}
              onPress={() => router.push({ pathname: '/map', params: { filter: group.filter } })}
            >
              <View className="mr-4 h-11 w-11 items-center justify-center rounded-full bg-[#202C39]">
                <Ionicons color={group.color} name={group.icon as never} size={21} />
              </View>
              <View className="flex-1">
                <Text className="text-[15px] font-bold text-white">{group.label}</Text>
                <Text className="mt-0.5 text-xs text-slate-400">{group.detail}</Text>
              </View>
              <Ionicons color="#718195" name="chevron-forward" size={19} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

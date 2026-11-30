import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

const missionTabs = ['Em andamento', 'Principais', 'Concluídas'];

export default function MissionsScreen() {
  const router = useRouter();
  return (
    <SafeAreaView className="bg-canvas flex-1">
      <ScrollView contentContainerClassName="pb-8" showsVerticalScrollIndicator={false}>
        <View className="flex-row items-center justify-between px-4 pb-4 pt-4">
          <Text className="text-3xl font-black tracking-[-0.8px] text-white">Missões</Text>
          <Pressable
            accessibilityLabel="Buscar missões"
            className="bg-surface h-12 w-12 items-center justify-center rounded-full"
          >
            <Ionicons color="#F4EFF7" name="search-outline" size={21} />
          </Pressable>
        </View>

        <View className="mx-4 overflow-hidden rounded-2xl bg-[#24102A]">
          <View className="h-32 justify-end bg-[#3D163E] px-5 pb-4">
            <Text className="text-[11px] font-bold uppercase tracking-[1.2px] text-[#FFB9D9]">
              História de Leonida
            </Text>
            <Text className="mt-1 text-2xl font-black text-white">A próxima parada</Text>
          </View>
          <View className="p-5">
            <View className="flex-row items-center gap-2">
              <View className="bg-accent rounded-full px-2 py-1">
                <Text className="text-[10px] font-black text-[#200611]">PRINCIPAL</Text>
              </View>
              <Text className="text-xs text-slate-300">Disponível quando quiser</Text>
            </View>
            <Text className="mt-3 text-lg font-bold text-white">Noite em Vice City</Text>
            <Text className="mt-1 text-sm leading-5 text-[#D1C7D5]">
              Siga a rota marcada e descubra o próximo contato. Sem spoilers, apenas o essencial.
            </Text>
            <Pressable
              className="bg-accent mt-5 h-12 flex-row items-center justify-center gap-2 rounded-xl"
              onPress={() => router.push({ pathname: '/map', params: { filter: 'missions' } })}
            >
              <Ionicons color="#200611" name="navigate-outline" size={18} />
              <Text className="font-bold text-[#200611]">Ver objetivos</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView
          className="mt-6"
          contentContainerClassName="gap-2 px-4"
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {missionTabs.map((tab, index) => (
            <Pressable
              className={`h-10 justify-center rounded-full px-4 ${index === 0 ? 'bg-accent' : 'bg-surface'}`}
              key={tab}
              onPress={() => router.push({ pathname: '/map', params: { filter: 'missions' } })}
            >
              <Text
                className={`text-sm font-bold ${index === 0 ? 'text-[#200611]' : 'text-slate-300'}`}
              >
                {tab}
              </Text>
            </Pressable>
          ))}
        </ScrollView>

        <View className="bg-surface mx-4 mt-7 rounded-2xl p-5">
          <View className="flex-row items-center justify-between">
            <Text className="text-base font-bold text-white">Sem missões salvas</Text>
            <Ionicons color="#FF3E95" name="flag-outline" size={23} />
          </View>
          <Text className="text-muted mt-2 text-sm leading-5">
            Quando você registrar uma missão, seus objetivos e dicas aparecem aqui.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

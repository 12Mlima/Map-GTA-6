import Ionicons from '@expo/vector-icons/Ionicons';
import { Pressable, SafeAreaView, ScrollView, Text, View } from 'react-native';

const settings = [
  { label: 'Marcadores pessoais', detail: 'Nenhum marcador criado', icon: 'bookmark-outline' },
  { label: 'Favoritos', detail: 'Nenhum local salvo', icon: 'heart-outline' },
  {
    label: 'Preferências do mapa',
    detail: 'Idioma, camadas e visualização',
    icon: 'options-outline',
  },
];

export default function ProfileScreen() {
  return (
    <SafeAreaView className="bg-canvas flex-1">
      <ScrollView contentContainerClassName="px-4 pb-8 pt-4" showsVerticalScrollIndicator={false}>
        <Text className="text-3xl font-black tracking-[-0.6px] text-white">Seu espaço</Text>
        <Text className="text-muted mt-2 text-[15px] leading-5">
          Configurações e atalhos que ficam apenas neste dispositivo.
        </Text>

        <View className="bg-surface mt-7 flex-row items-center rounded-2xl p-5">
          <View className="h-12 w-12 items-center justify-center rounded-full bg-[#2A2633]">
            <Ionicons color="#FF3E95" name="person-outline" size={25} />
          </View>
          <View className="ml-4 flex-1">
            <Text className="text-base font-bold text-white">Uso pessoal</Text>
            <Text className="mt-1 text-sm text-slate-400">
              Sem conta, anúncios ou sincronização.
            </Text>
          </View>
        </View>

        <Text className="mb-3 mt-8 text-sm font-bold text-white">Meu mapa</Text>
        <View className="bg-surface overflow-hidden rounded-2xl">
          {settings.map((setting, index) => (
            <Pressable
              accessibilityLabel={setting.label}
              className={`min-h-[76px] flex-row items-center px-4 ${index < settings.length - 1 ? 'border-b border-[#263442]' : ''}`}
              key={setting.label}
            >
              <Ionicons color="#B9C6D4" name={setting.icon as never} size={21} />
              <View className="ml-4 flex-1">
                <Text className="text-[15px] font-bold text-white">{setting.label}</Text>
                <Text className="mt-0.5 text-xs text-slate-400">{setting.detail}</Text>
              </View>
              <Ionicons color="#718195" name="chevron-forward" size={19} />
            </Pressable>
          ))}
        </View>

        <View className="mt-8 rounded-2xl bg-[#14202B] p-5">
          <Ionicons color="#6CC8EA" name="information-circle-outline" size={23} />
          <Text className="mt-3 text-base font-bold text-white">Sobre as informações do mapa</Text>
          <Text className="mt-1.5 text-sm leading-5 text-slate-300">
            Este é um projeto pessoal e não oficial. As localizações exibidas vêm de fontes
            comunitárias de terceiros.
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

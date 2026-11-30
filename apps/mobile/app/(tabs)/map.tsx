import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams } from 'expo-router';
import { type ComponentProps, useEffect, useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { WebView } from 'react-native-webview';

const COMMUNITY_MAP_URL = 'https://jeanropke.github.io/GTAVIMap/';
const COMMUNITY_MAP_HOST = 'jeanropke.github.io';

type FilterItem = {
  id: string;
  label: string;
  icon: ComponentProps<typeof Ionicons>['name'];
};

type FilterGroup = {
  title: string;
  items: readonly FilterItem[];
};

const filterGroups: readonly FilterGroup[] = [
  {
    title: 'Essenciais',
    items: [
      { id: 'all', label: 'Todos os locais', icon: 'apps-outline' },
      { id: 'favorites', label: 'Favoritos', icon: 'heart-outline' },
      { id: 'marked', label: 'Marcados por mim', icon: 'bookmark-outline' },
    ],
  },
  {
    title: 'Explorar',
    items: [
      { id: 'activities', label: 'Atividades', icon: 'bicycle-outline' },
      { id: 'collectibles', label: 'Colecionáveis', icon: 'diamond-outline' },
      { id: 'vehicles', label: 'Veículos', icon: 'car-sport-outline' },
      { id: 'food', label: 'Comida e bebida', icon: 'restaurant-outline' },
    ],
  },
  {
    title: 'Missões e serviços',
    items: [
      { id: 'missions', label: 'Missões', icon: 'flag-outline' },
      { id: 'heists', label: 'Assaltos', icon: 'cash-outline' },
      { id: 'shops', label: 'Lojas e serviços', icon: 'storefront-outline' },
      { id: 'weapons', label: 'Armas', icon: 'shield-outline' },
    ],
  },
  {
    title: 'Outros filtros',
    items: [
      { id: 'random', label: 'Eventos aleatórios', icon: 'flash-outline' },
      { id: 'operations', label: 'Operações ilegais', icon: 'alert-circle-outline' },
      { id: 'sports', label: 'Esportes', icon: 'football-outline' },
      { id: 'racing', label: 'Corridas', icon: 'speedometer-outline' },
      { id: 'stunts', label: 'Acrobacias', icon: 'rocket-outline' },
      { id: 'fishing', label: 'Pesca', icon: 'fish-outline' },
      { id: 'hunting', label: 'Caça', icon: 'paw-outline' },
      { id: 'points', label: 'Pontos de interesse', icon: 'location-outline' },
      { id: 'style', label: 'Estilo', icon: 'shirt-outline' },
      { id: 'cards', label: 'Cartas colecionáveis', icon: 'albums-outline' },
      { id: 'waink', label: 'Locais WAiNK', icon: 'eye-outline' },
    ],
  },
] as const;

const filterItems = filterGroups.flatMap((group) => group.items);

const mapCategories: Record<string, string | readonly string[] | 'all'> = {
  all: 'all',
  favorites: 'user_markers',
  marked: 'user_markers',
  activities: ['sports', 'racing', 'stunts', 'fishing', 'hunting', 'exploration'],
  collectibles: ['collectible_cards', 'collections', 'easter_eggs', 'waink_locations'],
  vehicles: 'vehicles',
  food: 'food_drink',
  missions: 'missions',
  heists: 'robberies',
  shops: 'locations',
  weapons: 'other',
  random: 'random_encounters',
  operations: 'illegal_operations',
  sports: 'sports',
  racing: 'racing',
  stunts: 'stunts',
  fishing: 'fishing',
  hunting: 'hunting',
  points: 'points_of_interest',
  style: 'style',
  cards: 'collectible_cards',
  waink: 'waink_locations',
};

function mapSearchScript(query: string) {
  return `(() => {
    const input = document.getElementById('marker-search');
    if (!input) return true;
    input.value = ${JSON.stringify(query)};
    input.dispatchEvent(new Event('input', { bubbles: true }));
    return true;
  })();`;
}

const forcePortugueseScript = `(() => {
  const select = document.getElementById('lang-select');
  if (!select || select.value === 'pt') return true;
  select.value = 'pt';
  select.dispatchEvent(new Event('change', { bubbles: true }));
  return true;
})();`;

function mapFilterScript(filterId: string) {
  const selected = mapCategories[filterId] ?? 'all';
  const categoryKeys = selected === 'all' ? [] : Array.isArray(selected) ? selected : [selected];

  return `(() => {
    const startedAt = Date.now();
    const categoryKeys = ${JSON.stringify(categoryKeys)};
    const applyFilter = () => {
      const showAll = document.getElementById('show-all-categories');
      const hideAll = document.getElementById('hide-all-categories');
      const categories = categoryKeys.map((key) => document.querySelector('[data-category-key="' + key + '"]')).filter(Boolean);

      if (!showAll || !hideAll || showAll.disabled || hideAll.disabled || (categoryKeys.length > 0 && categories.length === 0)) {
        if (Date.now() - startedAt < 8000) window.setTimeout(applyFilter, 150);
        return;
      }

      if (categoryKeys.length === 0) {
        showAll.click();
        return;
      }

      hideAll.click();
      window.setTimeout(() => {
        const targets = categoryKeys.map((key) => document.querySelector('[data-category-key="' + key + '"]')).filter(Boolean);
        targets.forEach((target) => { if (!target.classList.contains('active')) target.click(); });
        targets[0]?.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }, 180);
    };
    applyFilter();
    return true;
  })();`;
}

export default function MapScreen() {
  const mapRef = useRef<WebView<object>>(null);
  const { filter } = useLocalSearchParams<{ filter?: string }>();
  const { height, width } = useWindowDimensions();
  const compact = height < 700 || width < 360;
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [openFiltersOnLoad, setOpenFiltersOnLoad] = useState(Boolean(filter));
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [search, setSearch] = useState('');
  const selectedFilterLabel = useMemo(
    () => filterItems.find((item) => item.id === selectedFilter)?.label ?? 'Todos os locais',
    [selectedFilter],
  );

  useEffect(() => {
    if (!filter) return;
    setSelectedFilter(filterItems.find((item) => item.id === filter)?.id ?? 'all');
    setOpenFiltersOnLoad(true);
    mapRef.current?.injectJavaScript(`document.getElementById('toggle-sidebar')?.click(); true;`);
  }, [filter]);

  function selectFilter(filterId: string) {
    setSelectedFilter(filterId);
    mapRef.current?.injectJavaScript(mapFilterScript(filterId));
    setFiltersOpen(false);
  }

  function updateSearch(query: string) {
    setSearch(query);
    mapRef.current?.injectJavaScript(mapSearchScript(query));
  }

  function openMapFilters() {
    mapRef.current?.injectJavaScript(`document.getElementById('toggle-sidebar')?.click(); true;`);
  }

  return (
    <SafeAreaView className="bg-canvas flex-1">
      <View className="flex-row items-center justify-between px-4 pb-2 pt-2">
        <View className="min-w-0 flex-1 pr-3">
          <Text className="text-xl font-black tracking-[-0.4px] text-white">
            GTA 6 <Text className="text-accent">Explorer</Text>
          </Text>
          {!compact && (
            <Text className="mt-0.5 text-[11px] font-medium text-slate-400" numberOfLines={1}>
              Seu atlas pessoal de Leonida
            </Text>
          )}
        </View>
        <Pressable
          accessibilityLabel="Abrir configurações"
          className="bg-surface h-12 w-12 items-center justify-center rounded-full"
        >
          <Ionicons color="#DDE6EF" name="settings-outline" size={21} />
        </Pressable>
      </View>

      <View className="bg-surface mx-4 flex-row items-center rounded-[14px] px-4">
        <Ionicons color="#93A4B7" name="search-outline" size={20} />
        <TextInput
          accessibilityLabel="Buscar locais ou categorias"
          className="h-12 flex-1 px-3 text-[15px] text-white"
          onChangeText={updateSearch}
          placeholder="Buscar locais ou categorias"
          placeholderTextColor="#7C8B9B"
          value={search}
        />
        {search.length > 0 && (
          <Pressable
            accessibilityLabel="Limpar busca"
            className="h-12 w-10 items-center justify-center"
            onPress={() => updateSearch('')}
          >
            <Ionicons color="#93A4B7" name="close-circle" size={18} />
          </Pressable>
        )}
      </View>

      <View className="mx-4 mb-3 mt-3 flex-row gap-2">
        <Pressable
          accessibilityLabel="Abrir filtros do mapa"
          className="bg-accent h-12 flex-1 flex-row items-center justify-center gap-2 rounded-xl"
          onPress={openMapFilters}
        >
          <Ionicons color="#210614" name="options-outline" size={19} />
          <Text className="text-[13px] font-bold text-[#210614]">Filtros do mapa</Text>
        </Pressable>
        <Pressable
          accessibilityLabel="Abrir mapa no navegador"
          className="bg-surface h-12 flex-row items-center justify-center gap-2 rounded-xl px-4"
          onPress={() => Linking.openURL(COMMUNITY_MAP_URL)}
        >
          <Ionicons color="#DDE6EF" name="open-outline" size={18} />
          <Text className="text-[13px] font-bold text-white">Abrir</Text>
        </Pressable>
      </View>

      <View className="mx-4 mb-2 flex-row items-center gap-2">
        <View className="min-w-0 flex-1 flex-row items-center gap-2">
          <View className="h-2 w-2 rounded-full bg-emerald-400" />
          <Text className="flex-1 text-xs text-slate-300" numberOfLines={1}>
            GTAVIMap · ícones e categorias do mapa
          </Text>
        </View>
        <Pressable
          accessibilityLabel="Abrir categorias do mapa"
          className="max-w-[42%] flex-row items-center gap-1"
          onPress={openMapFilters}
        >
          <Text className="text-accent max-w-[160px] text-xs font-semibold" numberOfLines={1}>
            {selectedFilterLabel}
          </Text>
          <Ionicons color="#FF3E95" name="chevron-down" size={15} />
        </Pressable>
      </View>

      <View className="bg-surface mx-3 mb-3 flex-1 overflow-hidden rounded-2xl">
        {!failed ? (
          <WebView
            domStorageEnabled
            javaScriptEnabled
            onError={() => {
              setLoading(false);
              setFailed(true);
            }}
            onHttpError={(event) => {
              if (event.nativeEvent.statusCode >= 400) {
                setLoading(false);
                setFailed(true);
              }
            }}
            onLoadEnd={() => {
              setLoading(false);
              mapRef.current?.injectJavaScript(forcePortugueseScript);
              mapRef.current?.injectJavaScript(mapSearchScript(search));
              if (openFiltersOnLoad) {
                mapRef.current?.injectJavaScript(
                  `document.getElementById('toggle-sidebar')?.click(); true;`,
                );
                setOpenFiltersOnLoad(false);
              }
            }}
            onLoadStart={() => {
              setLoading(true);
              setFailed(false);
            }}
            onShouldStartLoadWithRequest={(request) => {
              if (request.url.startsWith('https://') && request.url.includes(COMMUNITY_MAP_HOST))
                return true;
              if (request.url.startsWith('http://') || request.url.startsWith('https://'))
                Linking.openURL(request.url);
              return false;
            }}
            setSupportMultipleWindows={false}
            source={{ uri: COMMUNITY_MAP_URL }}
            style={{ flex: 1, backgroundColor: '#07070D' }}
            ref={mapRef}
          />
        ) : (
          <View className="flex-1 items-center justify-center px-8">
            <View className="mb-5 h-14 w-14 items-center justify-center rounded-full bg-[#2A2633]">
              <Ionicons color="#FF3E95" name="map-outline" size={27} />
            </View>
            <Text className="text-center text-lg font-bold text-white">O mapa não abriu aqui</Text>
            <Text className="text-muted mt-2 text-center text-sm leading-5">
              O mapa comunitário pode bloquear a abertura dentro do aplicativo. Você ainda pode usar
              a versão no navegador.
            </Text>
            <Pressable
              className="bg-accent mt-6 h-12 flex-row items-center gap-2 rounded-xl px-5"
              onPress={() => Linking.openURL(COMMUNITY_MAP_URL)}
            >
              <Ionicons color="#210614" name="open-outline" size={18} />
              <Text className="font-bold text-[#210614]">Abrir no navegador</Text>
            </Pressable>
            <Pressable
              className="mt-2 h-12 items-center justify-center px-4"
              onPress={() => setFailed(false)}
            >
              <Text className="text-accent font-semibold">Tentar novamente</Text>
            </Pressable>
          </View>
        )}
        {loading && !failed && (
          <View
            className="bg-canvas absolute inset-0 items-center justify-center gap-3"
            pointerEvents="none"
          >
            <ActivityIndicator color="#FF3E95" size="large" />
            <Text className="text-sm text-slate-300">Preparando o mapa de Leonida…</Text>
          </View>
        )}
      </View>
      {!compact && (
        <Text className="px-5 pb-2 text-center text-[11px] text-slate-500">
          Não oficial · Dados, categorias e ícones fornecidos pelo GTAVIMap
        </Text>
      )}

      <Modal
        animationType="slide"
        onRequestClose={() => setFiltersOpen(false)}
        transparent
        visible={filtersOpen}
      >
        <View className="flex-1 justify-end bg-black/60">
          <View
            className="rounded-t-[24px] bg-[#101822] px-5 pb-7 pt-3"
            style={{ maxHeight: height * 0.78 }}
          >
            <View className="mb-4 h-1.5 w-10 self-center rounded-full bg-slate-600" />
            <View className="mb-5 flex-row items-center justify-between">
              <View>
                <Text className="text-2xl font-black text-white">Filtros do mapa</Text>
                <Text className="text-muted mt-1 text-sm">
                  Escolha o que quer encontrar em Leonida.
                </Text>
              </View>
              <Pressable
                accessibilityLabel="Fechar filtros"
                className="h-12 w-12 items-center justify-center rounded-full bg-[#1B2734]"
                onPress={() => setFiltersOpen(false)}
              >
                <Ionicons color="#DDE6EF" name="close" size={22} />
              </Pressable>
            </View>
            <ScrollView showsVerticalScrollIndicator={false}>
              {filterGroups.map((group) => (
                <View className="mb-6" key={group.title}>
                  <Text className="mb-2 text-xs font-bold uppercase tracking-[1.2px] text-slate-400">
                    {group.title}
                  </Text>
                  <View className="gap-2">
                    {group.items.map((item) => {
                      const active = item.id === selectedFilter;
                      return (
                        <Pressable
                          accessibilityState={{ selected: active }}
                          className={`min-h-12 flex-row items-center justify-between rounded-xl px-4 ${active ? 'bg-accent' : 'bg-[#17212D]'}`}
                          key={item.id}
                          onPress={() => selectFilter(item.id)}
                        >
                          <View className="flex-row items-center gap-3">
                            <Ionicons
                              color={active ? '#210614' : '#B8C5D2'}
                              name={item.icon}
                              size={20}
                            />
                            <Text
                              className={`text-[15px] font-semibold ${active ? 'text-[#210614]' : 'text-white'}`}
                            >
                              {item.label}
                            </Text>
                          </View>
                          {active && <Ionicons color="#210614" name="checkmark-circle" size={20} />}
                        </Pressable>
                      );
                    })}
                  </View>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

import { useState } from 'react';
import { ActivityIndicator, Linking, Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';

const COMMUNITY_MAP_URL = 'https://map.stateofleonida.net/';
const COMMUNITY_MAP_HOST = 'map.stateofleonida.net';

export default function MapScreen() {
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  return (
    <SafeAreaView style={styles.root}>
      <View style={styles.header}>
        <View style={styles.heading}>
          <Text style={styles.eyebrow}>LEONIDA • COMMUNITY MAP</Text>
          <Text style={styles.title}>GTA 6 <Text style={styles.accent}>EXPLORER</Text></Text>
        </View>
        <Pressable onPress={() => Linking.openURL(COMMUNITY_MAP_URL)} style={styles.openButton}>
          <Text style={styles.openButtonText}>ABRIR ↗</Text>
        </Pressable>
      </View>

      <View style={styles.mapContainer}>
        {!failed ? (
          <WebView
            source={{ uri: COMMUNITY_MAP_URL }}
            style={styles.webview}
            onLoadStart={() => { setLoading(true); setFailed(false); }}
            onLoadEnd={() => setLoading(false)}
            onError={() => { setLoading(false); setFailed(true); }}
            onHttpError={(event) => {
              if (event.nativeEvent.statusCode >= 400) {
                setLoading(false);
                setFailed(true);
              }
            }}
            onShouldStartLoadWithRequest={(request) => {
              const url = request.url;
              if (url.startsWith('https://') && url.includes(COMMUNITY_MAP_HOST)) return true;
              if (url.startsWith('http://') || url.startsWith('https://')) {
                Linking.openURL(url);
                return false;
              }
              return false;
            }}
            javaScriptEnabled
            domStorageEnabled
            allowsBackForwardNavigationGestures
            setSupportMultipleWindows={false}
            sharedCookiesEnabled
            thirdPartyCookiesEnabled
          />
        ) : (
          <View style={styles.fallback}>
            <Text style={styles.fallbackTitle}>Não foi possível carregar o mapa aqui</Text>
            <Text style={styles.fallbackText}>O site da comunidade pode bloquear a abertura dentro de aplicativos ou estar temporariamente indisponível.</Text>
            <Pressable onPress={() => Linking.openURL(COMMUNITY_MAP_URL)} style={styles.cta}>
              <Text style={styles.ctaText}>ABRIR MAPA NO NAVEGADOR</Text>
            </Pressable>
            <Pressable onPress={() => setFailed(false)} style={styles.retry}>
              <Text style={styles.retryText}>Tentar novamente</Text>
            </Pressable>
          </View>
        )}
        {loading && !failed && (
          <View style={styles.loading} pointerEvents="none">
            <ActivityIndicator size="large" color="#F4B942" />
            <Text style={styles.loadingText}>Carregando mapa da comunidade…</Text>
          </View>
        )}
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Mapa comunitário de terceiros • Não oficial</Text>
        <Text style={styles.footerLink} onPress={() => Linking.openURL(COMMUNITY_MAP_URL)}>map.stateofleonida.net</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#080B10' },
  header: { minHeight: 64, paddingHorizontal: 16, paddingVertical: 9, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  heading: { gap: 2 },
  eyebrow: { fontSize: 9, letterSpacing: 1.8, color: '#A2ADBA', fontWeight: '700' },
  title: { fontSize: 21, fontWeight: '900', color: '#F4F6F8', letterSpacing: 0.4 },
  accent: { color: '#F4B942' },
  openButton: { paddingHorizontal: 12, paddingVertical: 9, borderRadius: 9, backgroundColor: '#F4B942' },
  openButtonText: { color: '#11151C', fontSize: 10, fontWeight: '900', letterSpacing: 0.5 },
  mapContainer: { flex: 1, marginHorizontal: 8, marginBottom: 8, borderRadius: 14, overflow: 'hidden', borderWidth: 1, borderColor: '#253244', backgroundColor: '#111925' },
  webview: { flex: 1, backgroundColor: '#080B10' },
  loading: { ...StyleSheet.absoluteFillObject, alignItems: 'center', justifyContent: 'center', gap: 12, backgroundColor: '#080B10' },
  loadingText: { color: '#B6C0CD', fontSize: 12 },
  fallback: { flex: 1, padding: 26, alignItems: 'center', justifyContent: 'center', gap: 14 },
  fallbackTitle: { color: '#F4F6F8', fontSize: 18, fontWeight: '800', textAlign: 'center' },
  fallbackText: { color: '#AAB4BF', fontSize: 13, textAlign: 'center', lineHeight: 20 },
  cta: { backgroundColor: '#F4B942', paddingHorizontal: 18, paddingVertical: 13, borderRadius: 10, marginTop: 5 },
  ctaText: { color: '#11151C', fontWeight: '900', fontSize: 11 },
  retry: { padding: 10 },
  retryText: { color: '#F4B942', fontSize: 12, fontWeight: '700' },
  footer: { paddingHorizontal: 14, paddingVertical: 9, flexDirection: 'row', justifyContent: 'space-between', gap: 8, backgroundColor: '#0D121A', borderTopWidth: 1, borderTopColor: '#202A38' },
  footerText: { color: '#8793A2', fontSize: 9 },
  footerLink: { color: '#F4B942', fontSize: 9, fontWeight: '700' },
});

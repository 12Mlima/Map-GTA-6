# GTA 6 Explorer — starter

Monorepo inicial para um app mobile Android/iOS com mapa interativo de Leonida.

## Stack

- Mobile: Expo SDK 58, React Native 0.88, Expo Router, TypeScript
- Mapa: `@maplibre/maplibre-react-native` (build nativo; não funciona no Expo Go)
- API: NestJS + Bun runtime
- Banco: PostgreSQL + Drizzle ORM
- Validação/contratos: Zod (shared)

## Estrutura

- `apps/mobile`: aplicativo Android/iOS
- `apps/api`: API NestJS
- `packages/shared`: contratos compartilhados

## Próximos passos

1. Definir e validar a fonte do mapa-base (tiles raster/PMTiles ou imagem georreferenciada) e sua licença.
2. Importar dados comunitários com atribuição e proveniência por ponto.
3. Implementar autenticação, perfis de progresso e sincronização offline.
4. Adicionar painel administrativo para moderar pontos e correções.

## Executar

O scaffold contém os arquivos-base, mas ainda não inclui lockfile nem dependências instaladas.

```bash
bun install
bun run --cwd apps/mobile start
bun run --cwd apps/api start:dev
```

Para MapLibre, crie um development build com EAS ou `npx expo run:android` / `npx expo run:ios`. Expo Go não carrega o módulo nativo.

Configure `EXPO_PUBLIC_MAP_STYLE_URL` com um style JSON compatível e tiles autorizados antes de habilitar a camada real do mapa.

## Integração experimental do mapa comunitário

A tela principal do mapa agora abre `https://map.stateofleonida.net/` em um WebView, sem copiar nem hospedar os tiles, imagens ou marcadores do projeto externo. Foi adicionado `react-native-webview` às dependências.

Antes de publicar o aplicativo, confirme com os responsáveis pelo State of Leonida se permitem a incorporação em aplicativo de terceiros e quais créditos/condições exigem. A integração pode falhar se o site bloquear WebViews, cookies de terceiros ou navegação incorporada; nesse caso, a tela oferece abertura no navegador.

## Gerar APK Android para teste

O projeto está configurado para gerar um APK instalável usando EAS Build (build na nuvem da Expo):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

Na primeira execução, o EAS pode solicitar a criação/vinculação do projeto Expo. Depois do build, baixe o APK pelo link fornecido pelo EAS e instale no Android. Para distribuição pela Play Store, use o perfil `production` (AAB).

> O APK ainda precisa ser compilado. A compilação Android local exige Android SDK/Gradle; este ambiente de trabalho não possui Android SDK instalado.

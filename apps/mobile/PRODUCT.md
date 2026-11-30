# Product

<!-- impeccable:product-schema 1 -->

## Platform

adaptive

## Users

Marsel Lima, using a phone while exploring GTA VI. The product is for personal use only.

## Product Purpose

GTA 6 Explorer is a personal companion for finding places in Leonida, filtering the interactive map, and keeping an at-a-glance view of exploration progress.

## Positioning

A deliberately private, distraction-free map companion: rapid location discovery and personal exploration tracking without accounts, ads, or community workflows.

## Operating Context

The user opens the app on a phone during play or planning. The map is the primary task; search, category filters, map controls, and a quick progress view must be reachable one-handed.

## Capabilities and Constraints

- Expo Router and React Native app for Android and iOS.
- The map is currently displayed from GTAVIMap inside a WebView, retaining that service's own location icons and categories.
- The interface must remain clear when the map is unavailable and offer the browser fallback.
- Personal-use scope: no sign-in, social, moderation, notifications, or account synchronization.
- Location categories and interaction patterns are informed by GTAVIMap and GTACity references; their proprietary artwork, branding, and exact UI are not reused.

## Brand Commitments

- Product name: GTA 6 Explorer.
- The app is unofficial and must make that status clear.
- Reference level: dense, map-first companion interfaces with search, filter groups, progress, personal markers, and settings.

## Evidence on Hand

- Existing interactive map screen: `app/(tabs)/map.tsx`.
- Existing tab routes for Map, Progress, and Profile.
- GTAVIMap reference includes map search, show/hide filters, personal markers, progress, reset, and import/export settings.
- GTACity reference establishes the category of an unofficial GTA VI map-and-guide companion.

## Product Principles

1. The map is always the primary surface.
2. Filter discovery must be faster than browsing a long list.
3. Personal progress should be visible without becoming the screen's decoration.
4. Every control earns its space during one-handed mobile use.
5. Keep the app private, lightweight, and honest about third-party map data.

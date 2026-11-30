# Design system — GTA 6 Explorer

## Intent

An original, private field companion for exploring Leonida. The map is the work surface; the interface behaves like a compact, legible legend around it.

## Visual direction

**Leonida field atlas.** A black-plum map shell carries a neon-pink active state, violet support tones, and ice-blue geographic context. Pink means selected action or active filter; green confirms completion. This is an original system inspired by the information density of modern interactive maps, not by the styling or assets of any reference product.

## Foundations

- **Surfaces:** `canvas` is the map-night background; `surface` is an elevated control layer; borders are restrained and only used where an edge aids separation.
- **Type:** use the platform sans and clear weight contrast. Place and category names are short, high-contrast labels; supporting copy is compact but never cryptic.
- **Shape:** 12–16px for sheets and cards; round buttons only for isolated map actions.
- **Iconography:** Ionicons, used consistently at the same optical weight.
- **Navigation:** three top-level tabs: Map, Progress, Profile. Map controls remain thumb-reachable and do not block panning.

## Interaction

- Search is always visible at the map entry point.
- Category filters open in a bottom sheet, grouped by the kind of location.
- A selected filter is explicit, reversible, and reflected in the map toolbar.
- Loading, unavailable-map, empty-filter, and active-filter states use plain-language copy.

## Accessibility

- Every map action has an accessible label and 48dp target.
- Text and controls maintain high contrast against the dark base.
- Icons are paired with labels when their purpose is not universally obvious.

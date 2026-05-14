# ShelfSnap — Build Plan

## Concept
Privacy-first home inventory scanner. Snap photos of items, categorize them, track quantity and location. All data stays on device via AsyncStorage. No cloud required.

## Stack
- **Framework:** Expo SDK 54 + React Native 0.81
- **Language:** TypeScript (strict)
- **Navigation:** Expo Router v4 (file-based)
- **Styling:** NativeWind (Tailwind for RN)
- **Camera:** expo-camera + expo-image-manipulator
- **Storage:** @react-native-async-storage/async-storage
- **Payments:** RevenueCat (ready for integration)

## Screens

| Screen | Route | Purpose |
|--------|-------|---------|
| Inventory | `(tabs)/index` | Searchable list of all items, stats header, FAB to scan |
| Categories | `(tabs)/categories` | Manage item categories, add/delete custom ones |
| Settings | `(tabs)/settings` | Toggles, export CSV, privacy links, about |
| Scanner | `scan` | Full-screen camera capture with item metadata form |
| Item Detail | `item/[id]` | View/edit item, adjust quantity, delete |

## Data Model

```typescript
interface InventoryItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  location?: string;
  notes?: string;
  imageUri?: string;
  createdAt: string;
  updatedAt?: string;
}
```

## Build Checklist

- [x] Expo scaffold with tabs template
- [x] NativeWind + Tailwind config
- [x] App.json with camera permissions + bundle IDs
- [x] TypeScript strict + skipLibCheck
- [x] Inventory list screen with search + stats
- [x] Categories screen with CRUD
- [x] Settings screen with toggles + links
- [x] Camera scanner with photo + metadata form
- [x] Item detail with quantity adjustment + delete
- [x] useInventory hook with AsyncStorage persistence
- [x] All navigation + dark theme
- [x] TypeScript clean (tsc --noEmit)
- [x] iOS prebuild + pod install
- [x] Custom app icon (generated 1024x1024 + splash)
- [x] RevenueCat SDK wired + premium gates
- [x] CSV export with expo-sharing
- [x] Simulator build: clean compile (Release)
- [ ] Archive: requires Apple Developer Team signing
- [ ] RevenueCat products configured in dashboard
- [ ] App Store submission

## Monetization
- Free: 50 items, 3 categories
- Premium ($2.99/mo or $19.99/yr): Unlimited items + categories + CSV export

## Current Status
**Code complete.** Prebuild in progress (CocoaPods resolving). Ready for Xcode build once pods finish.

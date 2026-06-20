# ATS-AMF-TEXX — Architecture Documentation

## Overview

**ATS-AMF-TEXX** is a cross-platform mobile application (iOS, Android, Web) built with
[Expo SDK 56](https://docs.expo.dev/versions/v56.0.0/) and React Native 0.85.

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Expo | ~56.0.12 |
| Language | TypeScript | ~6.0.3 |
| Navigation | Expo Router (file-based) | ~56.2.11 |
| UI Runtime | React Native | 0.85.3 |
| Animations | react-native-reanimated | 4.3.1 |
| Gestures | react-native-gesture-handler | ~2.31.1 |
| Images | expo-image | ~56.0.11 |
| Icons | expo-symbols | ~56.0.6 |
| Native Tabs | @expo/ui | ~56.0.18 |
| Web support | react-native-web | ~0.21.0 |

---

## Folder Structure

```
ATS-AMF-TEXX/
├── src/
│   ├── app/                        # File-based routing (Expo Router)
│   │   ├── _layout.tsx             # Root Stack layout + ThemeProvider
│   │   ├── index.tsx               # Entry point → redirects to /login
│   │   ├── explore.tsx             # Legacy redirect → /(main)/explore
│   │   ├── login.tsx               # Login screen (unauthenticated)
│   │   └── (main)/                 # Authenticated route group
│   │       ├── _layout.tsx         # Tab navigator layout
│   │       ├── index.tsx           # Home screen
│   │       └── explore.tsx         # Explore screen
│   │
│   ├── components/                 # Reusable UI components
│   │   ├── ui/                     # Base primitives
│   │   │   ├── collapsible.tsx     # Animated accordion
│   │   │   └── form-field.tsx      # Labeled input with icon & validation
│   │   ├── animated-icon.tsx       # Animated splash icon (native)
│   │   ├── animated-icon.web.tsx   # Animated splash icon (web)
│   │   ├── app-tabs.tsx            # Tab bar (native — NativeTabs)
│   │   ├── app-tabs.web.tsx        # Tab bar (web — expo-router/ui)
│   │   ├── external-link.tsx       # Opens URLs in the OS browser
│   │   ├── hint-row.tsx            # Key/value hint row
│   │   ├── themed-text.tsx         # Text with theme & typography variants
│   │   ├── themed-view.tsx         # View with theme background variants
│   │   └── web-badge.tsx           # "Running on web" indicator
│   │
│   ├── constants/
│   │   └── theme.ts                # Color palette, Spacing scale, Fonts
│   │
│   ├── hooks/
│   │   ├── use-color-scheme.ts     # Native color scheme hook
│   │   ├── use-color-scheme.web.ts # Web color scheme hook
│   │   └── use-theme.ts            # Returns current theme colors object
│   │
│   ├── services/
│   │   └── auth.service.ts         # Login / logout API calls
│   │
│   ├── types/
│   │   ├── auth.ts                 # Auth-related type definitions
│   │   └── index.ts                # Barrel export
│   │
│   ├── utils/
│   │   └── validators.ts           # Form validation helpers
│   │
│   └── global.css                  # CSS variables for web fonts
│
├── assets/
│   ├── images/                     # Static images, splash, tab icons
│   └── expo.icon/                  # iOS app icon set
│
├── docs/                           # Project documentation
│   ├── ARCHITECTURE.md             # This file
│   ├── CHANGELOG.md                # Version history
│   └── screens/
│       └── LOGIN.md                # Login screen documentation
│
├── app.json                        # Expo app configuration
├── package.json                    # Dependencies & scripts
└── tsconfig.json                   # TypeScript config
```

---

## Routing Architecture

```
/ (index.tsx)
│
├── Redirect → /login (unauthenticated)
│
├── /login           (login.tsx)        ← standalone, no tabs
│
└── /(main)/         (main/_layout.tsx) ← authenticated group with tabs
    ├── /(main)/     → Home screen
    └── /(main)/explore → Explore screen
```

### Route Flow

```
App Start
   │
   ▼
index.tsx ──redirect──▶ /login
                            │
                    [credentials OK]
                            │
                            ▼
                    /(main)/ (Home tab)
```

---

## Naming Conventions

| Type | Convention | Example |
|---|---|---|
| Screen files | `kebab-case.tsx` | `login.tsx`, `user-profile.tsx` |
| Components | `PascalCase` export | `FormField`, `ThemedText` |
| Hooks | `use-kebab-case.ts` | `use-theme.ts` |
| Services | `kebab-case.service.ts` | `auth.service.ts` |
| Types | `PascalCase` interface/type | `AuthUser`, `LoginCredentials` |
| Constants | `SCREAMING_SNAKE_CASE` | `PURPLE`, `API_BASE` |
| Style objects | `camelCase` StyleSheet keys | `inputWrapper`, `buttonText` |

---

## Design System

Color tokens, spacing scale, and font definitions live in `src/constants/theme.ts`.

### Spacing Scale

| Token | Value |
|---|---|
| `Spacing.half` | 2 |
| `Spacing.one` | 4 |
| `Spacing.two` | 8 |
| `Spacing.three` | 16 |
| `Spacing.four` | 24 |
| `Spacing.five` | 32 |
| `Spacing.six` | 64 |

### Color Palette

| Token | Light | Dark |
|---|---|---|
| `text` | `#000000` | `#FFFFFF` |
| `background` | `#FFFFFF` | `#000000` |
| `backgroundElement` | `#F0F0F3` | `#212225` |
| `backgroundSelected` | `#E0E1E6` | `#2E3135` |
| `textSecondary` | `#60646C` | `#B0B4BA` |

---

## Adding a New Screen

1. Create `src/app/<screen-name>.tsx` (or inside a group like `(main)/`).
2. Add the screen to `src/app/_layout.tsx` `<Stack.Screen>` if it needs custom options.
3. Add a JSDoc file-header comment documenting the route.
4. Update `docs/CHANGELOG.md` and add a `docs/screens/<SCREEN>.md` file.

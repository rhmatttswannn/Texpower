# Changelog — ATS-AMF-TEXX

All notable changes to this project are documented here.
Format follows [Keep a Changelog](https://keepachangelog.com/en/1.0.0/).

---

## [0.2.0] — 2026-06-20

### Added
- **Login screen** (`src/app/login.tsx`) — pixel-faithful implementation of the
  approved Figma design. Features:
  - Username & password inputs with focus highlight
  - Client-side form validation via `validateLoginForm()`
  - "Ingat saya" checkbox with purple checked state
  - "Lupa Kata Sandi?" link (placeholder handler)
  - Purple submit button with loading state (`MEMPROSES...`)
  - System status badges (SISTEM AKTIF / V2.4.0-STABLE)
  - Animated entrance with `FadeInUp` / `FadeInDown` (react-native-reanimated)
  - Footer with brand name and copyright
- **`FormField` component** (`src/components/ui/form-field.tsx`) — reusable labeled
  text input with leading `expo-symbols` icon, focus highlight, error state, and
  inline error message.
- **`src/types/auth.ts`** — TypeScript interfaces: `LoginCredentials`, `AuthUser`,
  `UserRole`, `AuthContextValue`.
- **`src/types/index.ts`** — barrel export for all type definitions.
- **`src/services/auth.service.ts`** — `loginUser()` and `logoutUser()` placeholder
  functions ready for real API integration.
- **`src/utils/validators.ts`** — `validateUsername()`, `validatePassword()`,
  `validateLoginForm()` helpers.
- **`docs/ARCHITECTURE.md`** — full project architecture documentation.
- **`docs/CHANGELOG.md`** — this file.
- **`docs/screens/LOGIN.md`** — login screen specification.

### Changed
- **Routing restructured** to support pre-auth flow:
  - `src/app/_layout.tsx` → root `<Stack>` (was `ThemeProvider + NativeTabs`).
  - `src/app/index.tsx` → now redirects to `/login`.
  - `src/app/(main)/_layout.tsx` → new file; holds the `ThemeProvider + AppTabs`
    that were previously in root `_layout.tsx`.
  - `src/app/(main)/index.tsx` — home screen moved into authenticated group.
  - `src/app/(main)/explore.tsx` — explore screen moved into authenticated group.
  - `src/app/explore.tsx` — replaced with redirect to `/(main)/explore` to prevent
    route conflicts.
- **`src/components/app-tabs.web.tsx`** — updated `href` values to `/(main)/` and
  `/(main)/explore` to match new group structure.
- **`src/app/login.tsx`** refactored:
  - Replaced inline input markup with `<FormField>` component.
  - Added `validateLoginForm()` call before navigation.
  - Added `isSubmitting` loading state.
  - Added JSDoc file-header.
  - Extracted `STATUS_ITEMS` constant to eliminate repeated markup.

### Structure
```
src/
├── types/         ← NEW
├── services/      ← NEW
├── utils/         ← NEW
└── components/ui/
    └── form-field.tsx  ← NEW
```

---

## [0.1.0] — 2026-06-19

### Added
- Initial project scaffold generated with `create-expo-app` (Expo SDK 56 template).
- Two-tab layout: **Home** and **Explore**.
- Cross-platform support: iOS, Android, Web.
- Animated splash screen overlay (`AnimatedSplashOverlay`).
- `NativeTabs` integration (`expo-router/unstable-native-tabs`).
- Dark / light mode support via `useColorScheme()`.
- `ThemedText`, `ThemedView`, `AnimatedIcon`, `Collapsible`, `FormField` base
  components.
- React Compiler enabled (`experiments.reactCompiler: true`).
- Typed routes enabled (`experiments.typedRoutes: true`).

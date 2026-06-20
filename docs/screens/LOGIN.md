# Screen: Login

**Route:** `/login`
**File:** `src/app/login.tsx`
**Layout:** Standalone (no tab bar, no header)
**Auth required:** No

---

## Purpose

Entry point for unauthenticated users. Collects credentials, validates them
client-side, and navigates to the authenticated area `/(main)/` on success.

---

## Design Reference

Based on approved Figma design delivered 2026-06-20.

| Property | Value |
|---|---|
| Background | `#EFECFA` (light lavender) |
| Card background | `#FFFFFF` |
| Card border radius | `24px` |
| Card shadow | `#5B21B6` at 10% opacity, 32px blur |
| Primary / accent color | `#7C3AED` (violet-600) |

---

## UI Elements

| Element | Description |
|---|---|
| Card title | "Login Sistem" — `28px`, `800` weight |
| Subtitle | "Akses kontrol dan pengaturan ATS AMF Anda" |
| USERNAME field | `<FormField>` with `person` symbol icon |
| KATA SANDI field | `<FormField>` with `lock` symbol icon, `secureTextEntry` |
| Ingat saya | Custom checkbox (purple when checked) |
| Lupa Kata Sandi? | Purple text link (TODO: navigate to forgot-password screen) |
| MASUK button | Full-width, purple, `MEMPROSES...` label while loading |
| Status badges | `● SISTEM AKTIF` (green), `● V2.4.0-STABLE` (lavender) |
| Footer | "ATS-AMF" brand + copyright |

---

## State

| State var | Type | Default | Purpose |
|---|---|---|---|
| `username` | `string` | `''` | Controlled input value |
| `password` | `string` | `''` | Controlled input value |
| `rememberMe` | `boolean` | `false` | Persist session preference |
| `errors` | `Record<string, string>` | `{}` | Per-field validation errors |
| `isSubmitting` | `boolean` | `false` | Disables button, shows loading label |

---

## Validation

Handled by `validateLoginForm()` from `src/utils/validators.ts`.

| Field | Rules |
|---|---|
| username | Not empty · min 3 chars · `[a-zA-Z0-9_-]` only |
| password | Not empty · min 6 chars |

Errors are shown inline below each field via `<FormField error={...}>`.

---

## Navigation

| Trigger | Destination |
|---|---|
| Successful login | `router.replace('/(main)/')` |
| "Lupa Kata Sandi?" | TODO — `/forgot-password` |
| (Back) | Not available — screen is a root node |

---

## TODO / Future Work

- [ ] Connect `handleLogin` to `loginUser()` in `src/services/auth.service.ts`
- [ ] Store `AuthUser` token in `expo-secure-store`
- [ ] Implement `/forgot-password` screen
- [ ] Add biometric login option (Face ID / Fingerprint)
- [ ] Add error toast for network/server errors

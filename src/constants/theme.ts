/**
 * @file theme.ts
 * @description Single source of truth for all design tokens.
 *
 * Structure:
 *  - Palette   → raw color values (never used in components directly)
 *  - Colors    → semantic light/dark theme tokens (used via useTheme())
 *  - Brand     → app accent/brand colors (platform-independent)
 *  - Spacing   → 4-pt grid scale
 *  - Radius    → border-radius scale
 *  - Shadow    → reusable shadow presets (iOS/Android)
 *  - Typography → font size & weight scale
 *  - Fonts     → font-family per platform
 *  - Layout    → misc layout constants
 */

import '@/global.css';

import { Platform } from 'react-native';

// ─── Palette (raw values — DO NOT use directly in components) ────────────────

const Palette = {
  // Violet
  violet50:  '#F5F3FF',
  violet100: '#EDE9FE',
  violet200: '#DDD6FE',
  violet400: '#A78BFA',
  violet600: '#7C3AED',  // primary brand
  violet800: '#5B21B6',

  // Gray
  gray50:  '#F9FAFB',
  gray100: '#F3F4F6',
  gray200: '#E5E7EB',
  gray300: '#D1D5DB',
  gray400: '#9CA3AF',
  gray500: '#6B7280',
  gray700: '#374151',
  gray900: '#111827',

  // Semantic
  white: '#FFFFFF',
  black: '#000000',
  green500: '#22C55E',
  red400:   '#F87171',
  red500:   '#EF4444',
} as const;

// ─── Colors (semantic — light & dark) ────────────────────────────────────────

export const Colors = {
  light: {
    text:               Palette.black,
    background:         Palette.white,
    backgroundElement:  '#F0F0F3',
    backgroundSelected: '#E0E1E6',
    textSecondary:      '#60646C',
  },
  dark: {
    text:               Palette.white,
    background:         Palette.black,
    backgroundElement:  '#212225',
    backgroundSelected: '#2E3135',
    textSecondary:      '#B0B4BA',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

// ─── Brand ───────────────────────────────────────────────────────────────────

/**
 * App-level brand/accent colors.
 * Import these instead of hardcoding hex values in components.
 *
 * @example
 * import { Brand } from '@/constants/theme';
 * <View style={{ backgroundColor: Brand.primary }} />
 */
export const Brand = {
  /** Main accent — violet-600 */
  primary:        Palette.violet600,
  /** Lighter accent for badges / dots */
  primaryLight:   Palette.violet400,
  /** Dark shadow color for branded elements */
  primaryShadow:  Palette.violet800,
  /** Auth screen background — very light lavender */
  authBg:         '#EFECFA',
  /** Focused input background */
  inputFocusBg:   '#FDFAFF',
  /** System active indicator */
  systemActive:   Palette.green500,
} as const;

// ─── Input colors (form-level palette) ───────────────────────────────────────

export const InputColors = {
  background:      Palette.gray50,
  border:          Palette.gray200,
  borderFocus:     Brand.primary,
  borderError:     Palette.red500,
  backgroundFocus: Brand.inputFocusBg,
  backgroundError: '#FFF5F5',
  placeholder:     Palette.gray400,
  iconDefault:     Palette.gray400,
  iconFocus:       Brand.primary,
  iconError:       Palette.red500,
  label:           Palette.gray700,
  errorText:       Palette.red500,
} as const;

// ─── Spacing (4-pt grid) ─────────────────────────────────────────────────────

export const Spacing = {
  half:  2,
  one:   4,
  two:   8,
  three: 16,
  four:  24,
  five:  32,
  six:   64,
} as const;

// ─── Border radius ───────────────────────────────────────────────────────────

export const Radius = {
  xs:   4,
  sm:   8,
  md:   12,
  lg:   16,
  xl:   24,
  full: 9999,
} as const;

// ─── Shadow presets ───────────────────────────────────────────────────────────

export const Shadow = {
  /** Subtle card shadow */
  card: {
    shadowColor:   Palette.violet800,
    shadowOffset:  { width: 0, height: 8 },
    shadowOpacity: 0.10,
    shadowRadius:  32,
    elevation:     10,
  },
  /** Button shadow with brand color */
  button: {
    shadowColor:   Brand.primary,
    shadowOffset:  { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius:  12,
    elevation:     6,
  },
} as const;

// ─── Typography ───────────────────────────────────────────────────────────────

export const FontSize = {
  xs:    10,
  sm:    12,
  base:  14,
  md:    15,
  lg:    16,
  xl:    24,
  '2xl': 28,
  '3xl': 32,
  '4xl': 48,
} as const;

export const FontWeight = {
  medium:    '500' as const,
  semibold:  '600' as const,
  bold:      '700' as const,
  extrabold: '800' as const,
};

// ─── Font families ────────────────────────────────────────────────────────────

export const Fonts = Platform.select({
  ios: {
    sans:    'system-ui',
    serif:   'ui-serif',
    rounded: 'ui-rounded',
    mono:    'ui-monospace',
  },
  default: {
    sans:    'normal',
    serif:   'serif',
    rounded: 'normal',
    mono:    'monospace',
  },
  web: {
    sans:    'var(--font-display)',
    serif:   'var(--font-serif)',
    rounded: 'var(--font-rounded)',
    mono:    'var(--font-mono)',
  },
});

// ─── Layout ───────────────────────────────────────────────────────────────────

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;

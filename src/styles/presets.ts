/**
 * @file presets.ts
 * @description Shared StyleSheet presets — style objects composed from design
 *              tokens that are reused across multiple components/screens.
 *
 * Rules:
 *  - All values MUST come from `@/constants/theme`, never raw hex/numbers.
 *  - Presets are plain objects (not StyleSheet.create) so they can be spread
 *    into a component's own StyleSheet.
 *  - Keep this file small; if a style is used in only one place, it belongs
 *    in that component's own StyleSheet.
 */

import { Brand, FontSize, FontWeight, Radius, Shadow, Spacing } from '@/constants/theme';
import type { ViewStyle, TextStyle } from 'react-native';

// ─── Card ────────────────────────────────────────────────────────────────────

/** White elevated card used on auth screens. */
export const CardPreset: ViewStyle = {
  backgroundColor: '#FFFFFF',
  borderRadius: Radius.xl,
  paddingHorizontal: Spacing.four,
  paddingVertical: Spacing.five,
  gap: Spacing.three,
  ...Shadow.card,
};

// ─── Divider ─────────────────────────────────────────────────────────────────

export const DividerPreset: ViewStyle = {
  height: 1,
  backgroundColor: '#F3F4F6',
  marginVertical: Spacing.one,
};

// ─── Buttons ─────────────────────────────────────────────────────────────────

/** Primary solid button (brand violet). */
export const PrimaryButtonPreset: ViewStyle = {
  backgroundColor: Brand.primary,
  borderRadius: Radius.md + 2, // 14
  paddingVertical: 17,
  alignItems: 'center',
  justifyContent: 'center',
  ...Shadow.button,
};

export const PrimaryButtonTextPreset: TextStyle = {
  color: '#FFFFFF',
  fontSize: FontSize.md,
  fontWeight: FontWeight.bold,
  letterSpacing: 1.5,
};

// ─── Status badge ────────────────────────────────────────────────────────────

export const StatusRowPreset: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: Spacing.three,
  paddingTop: Spacing.one,
};

export const StatusItemPreset: ViewStyle = {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 6,
};

export const StatusDotPreset: ViewStyle = {
  width: 8,
  height: 8,
  borderRadius: Radius.full,
};

export const StatusTextPreset: TextStyle = {
  fontSize: FontSize.xs,
  fontWeight: FontWeight.bold,
  color: '#6B7280',
  letterSpacing: 0.8,
};

export const StatusSepPreset: ViewStyle = {
  width: 1,
  height: 12,
  backgroundColor: '#E5E7EB',
};

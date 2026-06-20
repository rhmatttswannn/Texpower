/**
 * @file form-field.tsx
 * @description Reusable labeled text-input with leading icon, focus highlight,
 *              and inline error message. Used across all forms in the app.
 *
 * Styling values come exclusively from `@/constants/theme`.
 */

import { SymbolView, SymbolViewProps } from 'expo-symbols';
import { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';

import { FontSize, FontWeight, InputColors, Radius, Spacing } from '@/constants/theme';

export interface FormFieldProps extends TextInputProps {
  /** Uppercase label shown above the input. */
  label: string;
  /** expo-symbols icon name (cross-platform). */
  iconName: SymbolViewProps['name'];
  /** Inline error message shown below the input when set. */
  error?: string;
}

/**
 * Labeled form input with icon and focus/error states.
 *
 * @example
 * <FormField
 *   label="USERNAME"
 *   iconName={{ ios: 'person', android: 'person', web: 'person' }}
 *   value={username}
 *   onChangeText={setUsername}
 * />
 */
export function FormField({ label, iconName, error, style, ...inputProps }: FormFieldProps) {
  const [focused, setFocused] = useState(false);

  const iconColor = error
    ? InputColors.iconError
    : focused
    ? InputColors.iconFocus
    : InputColors.iconDefault;

  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>

      <View
        style={[
          styles.inputWrapper,
          focused && styles.inputWrapperFocused,
          !!error && styles.inputWrapperError,
        ]}>
        <SymbolView
          name={iconName}
          size={17}
          tintColor={iconColor}
          style={styles.icon}
        />
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={InputColors.placeholder}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...inputProps}
        />
      </View>

      {!!error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

// ─── Styles — all values from design tokens ───────────────────────────────────

const styles = StyleSheet.create({
  group: {
    gap: Spacing.one + 3, // 7
  },
  label: {
    fontSize: FontSize.xs + 1,  // 11
    fontWeight: FontWeight.bold,
    color: InputColors.label,
    letterSpacing: 1.4,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: InputColors.background,
    borderRadius: Radius.md,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    borderColor: InputColors.border,
    height: 52,
  },
  inputWrapperFocused: {
    borderColor: InputColors.borderFocus,
    backgroundColor: InputColors.backgroundFocus,
  },
  inputWrapperError: {
    borderColor: InputColors.borderError,
    backgroundColor: InputColors.backgroundError,
  },
  icon: {
    marginRight: Spacing.two + 2, // 10
  },
  input: {
    flex: 1,
    fontSize: FontSize.md,
    color: '#111827',
    height: '100%',
  },
  errorText: {
    fontSize: FontSize.xs + 1, // 11
    color: InputColors.errorText,
    marginTop: Spacing.half,
  },
});

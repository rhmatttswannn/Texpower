/**
 * @file login.tsx
 * @description Login screen for ATS-AMF-TEXX.
 *              Handles credential input, client-side validation, and
 *              navigates to the main (authenticated) area on success.
 *
 * Route   : /login
 * Layout  : Standalone (no tab bar, no header)
 * Styling : All values from `@/constants/theme` and `@/styles/presets`
 */

import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, { FadeInDown, FadeInUp } from 'react-native-reanimated';
import { SafeAreaView } from 'react-native-safe-area-context';

import { FormField } from '@/components/ui/form-field';
import {
  Brand,
  FontSize,
  FontWeight,
  Radius,
  Spacing,
} from '@/constants/theme';
import {
  CardPreset,
  DividerPreset,
  PrimaryButtonPreset,
  PrimaryButtonTextPreset,
  StatusDotPreset,
  StatusItemPreset,
  StatusRowPreset,
  StatusSepPreset,
  StatusTextPreset,
} from '@/styles/presets';
import { validateLoginForm } from '@/utils/validators';

// ─── Static data ─────────────────────────────────────────────────────────────

const STATUS_ITEMS = [
  { label: 'SISTEM AKTIF',  color: Brand.systemActive },
  { label: 'V2.4.0-STABLE', color: Brand.primaryLight },
] as const;

// ─── Screen ───────────────────────────────────────────────────────────────────

export default function LoginScreen() {
  const [username,    setUsername]    = useState('');
  const [password,    setPassword]    = useState('');
  const [rememberMe,  setRememberMe]  = useState(false);
  const [errors,      setErrors]      = useState<Record<string, string>>({});
  const [isSubmitting,setIsSubmitting] = useState(false);

  // ── Handlers ────────────────────────────────────────────────────────────────

  const clearError = (field: string) =>
    setErrors((prev) => ({ ...prev, [field]: '' }));

  const handleLogin = async () => {
    const validationErrors = validateLoginForm(username, password);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setIsSubmitting(true);
    try {
      // TODO: replace with real call to `loginUser()` in src/services/auth.service.ts
      await new Promise((r) => setTimeout(r, 800));
      router.replace('/(main)/');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotPassword = () => {
    // TODO: router.push('/forgot-password');
  };

  // ── Render ──────────────────────────────────────────────────────────────────

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>

          {/* ── Card ── */}
          <Animated.View entering={FadeInUp.duration(500).springify()} style={styles.card}>

            {/* Header */}
            <View style={styles.header}>
              <Text style={styles.title}>Login Sistem</Text>
              <Text style={styles.subtitle}>
                Akses kontrol dan pengaturan ATS AMF Anda
              </Text>
            </View>

            <View style={styles.divider} />

            {/* Form */}
            <FormField
              label="USERNAME"
              iconName={{ ios: 'person', android: 'person', web: 'person' }}
              placeholder="Masukkan username"
              value={username}
              onChangeText={(v) => { setUsername(v); clearError('username'); }}
              autoCapitalize="none"
              autoCorrect={false}
              error={errors.username}
            />

            <FormField
              label="KATA SANDI"
              iconName={{ ios: 'lock', android: 'lock', web: 'lock' }}
              placeholder="••••••••"
              value={password}
              onChangeText={(v) => { setPassword(v); clearError('password'); }}
              secureTextEntry
              error={errors.password}
            />

            {/* Remember me + Forgot password */}
            <View style={styles.rowBetween}>
              <Pressable
                style={styles.checkboxRow}
                onPress={() => setRememberMe((prev) => !prev)}>
                <View style={[styles.checkbox, rememberMe && styles.checkboxChecked]}>
                  {rememberMe && (
                    <SymbolView
                      name={{ ios: 'checkmark', android: 'check', web: 'check' }}
                      size={10}
                      tintColor="#fff"
                    />
                  )}
                </View>
                <Text style={styles.rememberText}>Ingat saya</Text>
              </Pressable>

              <Pressable onPress={handleForgotPassword}>
                <Text style={styles.forgotText}>Lupa Kata Sandi?</Text>
              </Pressable>
            </View>

            {/* Submit */}
            <Pressable
              style={({ pressed }) => [
                styles.button,
                pressed && styles.buttonPressed,
                isSubmitting && styles.buttonDisabled,
              ]}
              onPress={handleLogin}
              disabled={isSubmitting}>
              {({ pressed }) => (
                <Text style={[styles.buttonText, pressed && styles.buttonTextPressed]}>
                  {isSubmitting ? 'MEMPROSES...' : 'MASUK  →'}
                </Text>
              )}
            </Pressable>

            {/* Status badges */}
            <View style={styles.statusRow}>
              {STATUS_ITEMS.map((item, index) => (
                <View key={item.label} style={styles.statusItem}>
                  {index > 0 && <View style={styles.statusSep} />}
                  <View style={[styles.statusDot, { backgroundColor: item.color }]} />
                  <Text style={styles.statusText}>{item.label}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* ── Footer ── */}
          <Animated.View
            entering={FadeInDown.duration(500).delay(200).springify()}
            style={styles.footer}>
            <Text style={styles.footerBrand}>ATS-AMF</Text>
            <Text style={styles.footerCopy}>
              © 2026 by Texere Panggonan Karya Utama
            </Text>
          </Animated.View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

// ─── Styles — all values from design tokens / presets ────────────────────────

const styles = StyleSheet.create({
  flex:      { flex: 1 },
  safeArea:  { flex: 1, backgroundColor: Brand.authBg },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.three + 4, // 20
    paddingVertical:   Spacing.five,
    gap:               Spacing.four,
  },

  // Card — spreads the shared preset, then overrides padding
  card: {
    ...CardPreset,
    paddingHorizontal: Spacing.four + 4, // 28
    paddingVertical:   Spacing.five,
    gap:               Spacing.three + 4, // 20
  },

  // Header
  header:   { alignItems: 'center', gap: Spacing.two },
  title: {
    fontSize:      FontSize['2xl'],
    fontWeight:    FontWeight.extrabold,
    color:         '#111827',
    letterSpacing: -0.5,
    textAlign:     'center',
  },
  subtitle: {
    fontSize:   FontSize.base,
    color:      '#6B7280',
    textAlign:  'center',
    lineHeight: 21,
  },
  divider: DividerPreset,

  // Remember / Forgot
  rowBetween: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:           Spacing.two,
  },
  checkbox: {
    width:           18,
    height:          18,
    borderRadius:    Radius.xs,
    borderWidth:     1.5,
    borderColor:     '#D1D5DB',
    backgroundColor: '#fff',
    justifyContent:  'center',
    alignItems:      'center',
  },
  checkboxChecked: {
    backgroundColor: Brand.primary,
    borderColor:     Brand.primary,
  },
  rememberText: { fontSize: FontSize.base, color: '#374151' },
  forgotText:   { fontSize: FontSize.base, color: Brand.primary, fontWeight: FontWeight.bold },

  // Button — spreads the shared preset
  button:          PrimaryButtonPreset,
  buttonPressed:   { opacity: 0.88, shadowOpacity: 0.2 },
  buttonDisabled:  { opacity: 0.6 },
  buttonText:      PrimaryButtonTextPreset,
  buttonTextPressed: { opacity: 0.9 },

  // Status badges — spread shared presets
  statusRow:  StatusRowPreset,
  statusItem: StatusItemPreset,
  statusDot:  StatusDotPreset,
  statusText: StatusTextPreset,
  statusSep:  StatusSepPreset,

  // Footer
  footer: {
    alignItems:     'center',
    gap:            Spacing.one + 2, // 6
    paddingVertical: Spacing.two,
  },
  footerBrand: {
    fontSize:      FontSize.lg,
    fontWeight:    FontWeight.extrabold,
    color:         Brand.primary,
    letterSpacing: 1,
  },
  footerCopy: {
    fontSize:  FontSize.sm,
    color:     '#9CA3AF',
    textAlign: 'center',
  },
});

/**
 * @file validators.ts
 * @description Form validation utility functions used across the application.
 */

/** Result object returned by every validator. */
export interface ValidationResult {
  valid: boolean;
  message?: string;
}

/**
 * Validate a username input.
 * - Must not be empty.
 * - Must be at least 3 characters.
 * - Only alphanumeric characters, underscores, and hyphens.
 */
export function validateUsername(value: string): ValidationResult {
  if (!value.trim()) return { valid: false, message: 'Username tidak boleh kosong.' };
  if (value.trim().length < 3) return { valid: false, message: 'Username minimal 3 karakter.' };
  if (!/^[a-zA-Z0-9_-]+$/.test(value.trim()))
    return { valid: false, message: 'Username hanya boleh berisi huruf, angka, _ atau -.' };
  return { valid: true };
}

/**
 * Validate a password input.
 * - Must not be empty.
 * - Must be at least 6 characters.
 */
export function validatePassword(value: string): ValidationResult {
  if (!value) return { valid: false, message: 'Kata sandi tidak boleh kosong.' };
  if (value.length < 6) return { valid: false, message: 'Kata sandi minimal 6 karakter.' };
  return { valid: true };
}

/**
 * Run both validators and return a map of field errors.
 * Returns an empty object when all fields are valid.
 */
export function validateLoginForm(username: string, password: string): Record<string, string> {
  const errors: Record<string, string> = {};
  const u = validateUsername(username);
  const p = validatePassword(password);
  if (!u.valid && u.message) errors.username = u.message;
  if (!p.valid && p.message) errors.password = p.message;
  return errors;
}
